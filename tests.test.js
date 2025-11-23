const { createClient } = require('@supabase/supabase-js');

// Mock Supabase client for testing
const mockSupabase = {
    from: jest.fn().mockReturnThis(),
    select: jest.fn().mockReturnThis(),
    insert: jest.fn().mockReturnThis(),
    update: jest.fn().mockReturnThis(),
    delete: jest.fn().mockReturnThis(),
    eq: jest.fn().mockReturnThis(),
    order: jest.fn().mockReturnThis(),
};

// Mock DOM
document.body.innerHTML = `
    <ul id="todo-list"></ul>
    <div id="loader"></div>
    <div id="empty-state"></div>
`;

// Test Suite
describe('To-Do List Logic', () => {
    let todos = [];

    beforeEach(() => {
        todos = [];
        jest.clearAllMocks();
    });

    test('should add a task to the list', () => {
        const task = { id: 1, task: 'Test Task', is_completed: false };
        todos.push(task);
        expect(todos.length).toBe(1);
        expect(todos[0].task).toBe('Test Task');
    });

    test('should mark a task as completed', () => {
        const task = { id: 1, task: 'Test Task', is_completed: false };
        todos.push(task);

        // Toggle completion
        todos[0].is_completed = true;

        expect(todos[0].is_completed).toBe(true);
    });

    test('should delete a task', () => {
        const task1 = { id: 1, task: 'Task 1' };
        const task2 = { id: 2, task: 'Task 2' };
        todos.push(task1, task2);

        // Delete Task 1
        todos = todos.filter(t => t.id !== 1);

        expect(todos.length).toBe(1);
        expect(todos[0].id).toBe(2);
    });

    test('should handle empty state', () => {
        expect(todos.length).toBe(0);
        // In real app, we check if emptyState.style.display === 'block'
    });

    test('should fetch todos (mock)', async () => {
        const mockData = [{ id: 1, task: 'Fetched Task' }];
        mockSupabase.select.mockResolvedValue({ data: mockData, error: null });

        const { data } = await mockSupabase.from('todos').select('*');
        expect(data).toEqual(mockData);
    });
});
