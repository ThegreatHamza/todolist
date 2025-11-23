
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://ngqpvjtixbeliblvyqfg.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ncXB2anRpeGJlbGlibHZ5cWZnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM3MjcyMzYsImV4cCI6MjA3OTMwMzIzNn0.alCdPurwl81cgIqLcoSVyGaPvRNLauELloMZ1qCzatE';
const supabase = createClient(supabaseUrl, supabaseKey);

async function testSelect() {
    console.log('Testing Supabase SELECT...');
    try {
        const { data, error } = await supabase
            .from('todos')
            .select('*');

        if (error) {
            console.error('SELECT failed:', error.message);
        } else {
            console.log('SELECT successful!');
            console.log('Count:', data.length);
            console.log('Data:', data);
        }
    } catch (err) {
        console.error('Unexpected error:', err.message);
    }
}

testSelect();
