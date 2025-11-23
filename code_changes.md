# Code Changes Report

## Modified Files

### `index.html`
Updated the structure to match the requirements:
- Changed input ID to `new-task`.
- Changed button ID to `add`.
- Ensured list ID is `todo-list`.

### `style.css`
Added styles for:
- Completed tasks (strikethrough, opacity).
- Checkbox styling.
- Interactive states.

### `script.js`
Implemented core logic:
- **Supabase Client**: Initialized with placeholder credentials.
- **State Management**: Local `todos` array for optimistic UI.
- **Features**:
    - `fetchTodos()`: Loads tasks from Supabase.
    - `addTask()`: Adds task to local state immediately, then syncs with DB. Handles errors by rolling back.
    - `toggleTask()`: Updates completion status optimistically.
    - `deleteTask()`: Removes task optimistically.
    - **Real-time**: Subscribed to `postgres_changes` for live updates.

## Key Implementation Details
```javascript
// Optimistic Update Example
async function addTask(text) {
    // ...
    // Optimistic Update
    todos.unshift(newTodo);
    renderTodos();
    
    try {
        // DB Call
        const { data, error } = await supabase.from('todos').insert([todoData]);
        if (error) throw error;
        // ...
    } catch (error) {
        // Rollback
        todos = todos.filter(t => t.id !== newTodo.id);
        renderTodos();
    }
}
```
