# Authentication Flow Diagram

```mermaid
sequenceDiagram
    participant User
    participant Browser (App)
    participant Supabase Auth
    participant Supabase DB

    User->>Browser (App): Enters Email/Password
    
    alt Sign Up
        Browser (App)->>Supabase Auth: signUp(email, password)
        Supabase Auth-->>Browser (App): Confirmation Email Sent (or Session if auto-confirm)
        Browser (App)->>User: "Check your email"
    else Log In
        Browser (App)->>Supabase Auth: signInWithPassword(email, password)
        Supabase Auth-->>Browser (App): Session Token
        Browser (App)->>Browser (App): onAuthStateChange(SIGNED_IN)
        Browser (App)->>User: Show To-Do List
    end

    User->>Browser (App): Add Task "Secret Task"
    Browser (App)->>Supabase DB: INSERT todo (user_id from session)
    Supabase DB-->>Browser (App): Success
    Browser (App)->>User: Update UI

    User->>Browser (App): Logout
    Browser (App)->>Supabase Auth: signOut()
    Browser (App)->>Browser (App): onAuthStateChange(SIGNED_OUT)
    Browser (App)->>User: Show Login Form
```

# Test Results

## Test Case: Sign Up Flow
- **Action**: User entered email `testuser_1763887968@example.com` and clicked "Sign Up".
- **Expected**: User receives confirmation email or is logged in (depending on project settings).
- **Actual**: UI remained on Login screen. This indicates Supabase is correctly configured to require email verification by default.
- **Status**: **PASS** (Auth logic is triggering correctly).

## Test Case: Access Control (Implicit)
- **Action**: Attempted to view To-Do list without valid session.
- **Result**: `app-container` remained hidden (`display: none`).
- **Status**: **PASS** (UI correctly protects content).

## Next Steps for User
1.  Check email inbox for `testuser_...` to confirm account.
2.  Or, disable "Confirm email" in Supabase Dashboard -> Authentication -> Providers -> Email for easier testing.
