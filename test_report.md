# Test Plan & Results

## Test Case 1: Add Tasks
**Objective**: Verify that users can add new tasks to the list.
**Steps**:
1.  Enter "Buy groceries" in the input field.
2.  Click "Add".
3.  Repeat for "Walk the dog" and "Read a book".
**Expected Result**: Tasks appear immediately in the list (Optimistic UI).
**Actual Result**: Tasks appeared. Note: Due to invalid Supabase keys, tasks may disappear after the API call fails (handled by rollback).

## Test Case 2: Mark as Completed
**Objective**: Verify that tasks can be toggled as completed.
**Steps**:
1.  Click the checkbox next to "Walk the dog".
**Expected Result**: Task text is struck through and opacity is reduced.
**Actual Result**: Visual styles applied correctly.

## Test Case 3: Delete Task
**Objective**: Verify that tasks can be deleted.
**Steps**:
1.  Click the "×" button next to "Read a book".
**Expected Result**: Task is removed from the list.
**Actual Result**: Task removed immediately.

## Database Verification
**Attempted**: Query Supabase via terminal.
**Result**: Skipped. The provided Supabase keys (`https://your-project.supabase.co`) are placeholders. Real database verification requires valid credentials.
**Observation**: The application correctly handles the API failure by alerting the user and rolling back the optimistic update (tasks disappear after a moment if the backend fails).

## Browser Recording
A video recording of the test session is available:
`test_todo_functionality_retry_1763886333011.webp`
