// import { createClient } from '@supabase/supabase-js' // using CDN in index.html
const { createClient } = supabase

// Supabase configuration
const supabaseUrl = 'https://ngqpvjtixbeliblvyqfg.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ncXB2anRpeGJlbGlibHZ5cWZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MjcyMzYsImV4cCI6MjA3OTMwMzIzNn0.alCdPurwl81cgIqLcoSVyGaPvRNLauELloMZ1qCzatE'
const supabase = createClient(supabaseUrl, supabaseKey)

// DOM Elements
const authContainer = document.getElementById('auth-container');
const appContainer = document.getElementById('app-container');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const loginBtn = document.getElementById('login-btn');
const signupBtn = document.getElementById('signup-btn');
const authMessage = document.getElementById('auth-message');
const logoutBtn = document.getElementById('logout-btn');
const userEmailDisplay = document.getElementById('user-email');

const todoList = document.getElementById('todo-list');
const newTaskInput = document.getElementById('new-task');
const addBtn = document.getElementById('add');
const loader = document.getElementById('loader');
const emptyState = document.getElementById('empty-state');

// State
let todos = [];
let currentUser = null;

console.log('App initialized');

// Auth Logic
async function handleAuth(action) {
    const email = emailInput.value;
    const password = passwordInput.value;

    if (!email || !password) {
        authMessage.textContent = 'Please enter both email and password.';
        authMessage.style.color = 'red';
        return;
    }

    authMessage.textContent = 'Processing...';
    authMessage.style.color = 'var(--text-secondary)';

    try {
        let result;
        if (action === 'signup') {
            result = await supabase.auth.signUp({ email, password });
        } else {
            result = await supabase.auth.signInWithPassword({ email, password });
        }

        const { data, error } = result;

        if (error) throw error;

        if (action === 'signup' && !data.session) {
            authMessage.textContent = 'Check your email for the confirmation link!';
            authMessage.style.color = 'green';
        } else {
            // Login successful (handled by onAuthStateChange)
            authMessage.textContent = '';
        }
    } catch (error) {
        authMessage.textContent = error.message;
        authMessage.style.color = 'red';
    }
}

// Auth Listeners
loginBtn.addEventListener('click', () => handleAuth('login'));
signupBtn.addEventListener('click', () => handleAuth('signup'));
logoutBtn.addEventListener('click', async () => {
    await supabase.auth.signOut();
});

// Auth State Change
supabase.auth.onAuthStateChange((event, session) => {
    console.log('Auth Event:', event);
    if (session) {
        currentUser = session.user;
        authContainer.style.display = 'none';
        appContainer.style.display = 'block';
        userEmailDisplay.textContent = `Logged in as: ${currentUser.email}`;
        fetchTodos();

        // Subscribe to changes for this user
        setupRealtimeSubscription();
    } else {
        currentUser = null;
        todos = [];
        renderTodos();
        authContainer.style.display = 'block';
        appContainer.style.display = 'none';
    }
});

// Real-time Subscription
let realtimeChannel;
function setupRealtimeSubscription() {
    if (realtimeChannel) supabase.removeChannel(realtimeChannel);

    realtimeChannel = supabase
        .channel('todos')
        .on('postgres_changes',
            {
                event: '*',
                schema: 'public',
                table: 'todos',
                filter: `user_id=eq.${currentUser.id}`
            },
            payload => {
                console.log('Change received!', payload);
                fetchTodos();
            }
        )
        .subscribe();
}

// Fetch Todos
async function fetchTodos() {
    if (!currentUser) return;

    // Show loader
    loader.style.display = 'block';
    todoList.style.display = 'none';
    emptyState.style.display = 'none';

    try {
        const { data, error } = await supabase
            .from('todos')
            .select('*')
            .eq('user_id', currentUser.id)
            .order('created_at', { ascending: false });

        if (error) throw error;

        todos = data || [];
        renderTodos();
    } catch (error) {
        console.error('Error fetching todos:', error.message);
    } finally {
        loader.style.display = 'none';
        todoList.style.display = 'block';
    }
}

// Render Todos
function renderTodos() {
    todoList.innerHTML = '';

    if (todos.length === 0) {
        emptyState.style.display = 'block';
    } else {
        emptyState.style.display = 'none';
        todos.forEach(todo => {
            const li = document.createElement('li');
            if (todo.is_completed) li.classList.add('completed');

            li.innerHTML = `
                <input type="checkbox" ${todo.is_completed ? 'checked' : ''}>
                <span>${escapeHtml(todo.task)}</span>
                <button class="delete-btn">×</button>
            `;

            // Event Listeners for this item
            const checkbox = li.querySelector('input[type="checkbox"]');
            checkbox.addEventListener('change', () => toggleTask(todo.id, checkbox.checked));

            const deleteBtn = li.querySelector('.delete-btn');
            deleteBtn.addEventListener('click', () => deleteTask(todo.id));

            todoList.appendChild(li);
        });
    }
}

// Add Task
async function addTask(text) {
    if (!text.trim() || !currentUser) return;

    const newTodo = {
        task: text,
        is_completed: false,
        user_id: currentUser.id, // Associate with user
        // Generate a temporary ID for optimistic UI
        id: Date.now(),
        created_at: new Date().toISOString()
    };

    // Optimistic Update
    todos.unshift(newTodo);
    renderTodos();
    newTaskInput.value = '';

    try {
        // Remove temp ID before sending to DB
        const { id, ...todoData } = newTodo;

        const { data, error } = await supabase
            .from('todos')
            .insert([todoData])
            .select();

        if (error) throw error;

        // Replace temp item with real item from DB
        if (data && data.length > 0) {
            todos[0] = data[0];
            renderTodos();
        }
    } catch (error) {
        console.error('Error adding task:', error.message);
        alert('Failed to save task. ' + error.message);
        // Rollback optimistic update
        todos = todos.filter(t => t.id !== newTodo.id);
        renderTodos();
        newTaskInput.value = text;
    }
}

// Toggle Task
async function toggleTask(id, isCompleted) {
    const todoIndex = todos.findIndex(t => t.id === id);
    if (todoIndex === -1) return;

    const previousState = todos[todoIndex].is_completed;
    todos[todoIndex].is_completed = isCompleted;
    renderTodos();

    try {
        const { error } = await supabase
            .from('todos')
            .update({ is_completed: isCompleted })
            .eq('id', id)
            .eq('user_id', currentUser.id); // Security check

        if (error) throw error;
    } catch (error) {
        console.error('Error updating task:', error.message);
        todos[todoIndex].is_completed = previousState;
        renderTodos();
    }
}

// Delete Task
async function deleteTask(id) {
    const todoIndex = todos.findIndex(t => t.id === id);
    if (todoIndex === -1) return;

    const deletedTodo = todos[todoIndex];
    todos = todos.filter(t => t.id !== id);
    renderTodos();

    try {
        const { error } = await supabase
            .from('todos')
            .delete()
            .eq('id', id)
            .eq('user_id', currentUser.id); // Security check

        if (error) throw error;
    } catch (error) {
        console.error('Error deleting task:', error.message);
        todos.splice(todoIndex, 0, deletedTodo);
        renderTodos();
    }
}

// Helper
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Global Event Listeners
addBtn.addEventListener('click', () => {
    addTask(newTaskInput.value);
});

newTaskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask(newTaskInput.value);
    }
});
