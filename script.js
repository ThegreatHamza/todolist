import { createClient } from '@supabase/supabase-js'

// Supabase configuration
const supabaseUrl = 'https://your-project.supabase.co'
const supabaseKey = 'eyJ...your-key'
const supabase = createClient(supabaseUrl, supabaseKey)

// DOM Elements
const todoList = document.getElementById('todo-list');
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');

// Placeholder for logic
console.log('App initialized');

// Function to add a task (Client-side only for now as per instructions)
function addTask(text) {
    if (!text) return;
    
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${text}</span>
        <button class="delete-btn">×</button>
    `;
    
    // Delete functionality
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });

    todoList.appendChild(li);
    todoInput.value = '';
}

// Event Listeners
addBtn.addEventListener('click', () => {
    addTask(todoInput.value);
});

todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTask(todoInput.value);
    }
});

// Example of using Supabase client (commented out until real config is provided)
/*
async function fetchTodos() {
    const { data, error } = await supabase
        .from('todos')
        .select('*')
    if (error) console.error('Error fetching todos:', error)
    else console.log('Todos:', data)
}
*/
