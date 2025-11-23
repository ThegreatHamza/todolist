-- Enable Row Level Security
ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

-- Create a policy that allows users to see only their own todos
CREATE POLICY "User todos" 
ON todos 
FOR ALL 
USING (auth.uid() = user_id)
WITH CHECK (auth.uid() = user_id);

-- Note: Ensure your 'todos' table has a 'user_id' column of type UUID that references auth.users.
-- ALTER TABLE todos ADD COLUMN user_id UUID REFERENCES auth.users(id);
