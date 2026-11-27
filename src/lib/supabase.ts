import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://mgkkqtgmlorhvccfyvgi.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IjdiZWI0ZmM3LTI1Y2ItNDI5OC05YmI2LThlYWEwMTc0NTkzOCJ9.eyJwcm9qZWN0SWQiOiJtZ2trcXRnbWxvcmh2Y2NmeXZnaSIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzk1NzgxOTMwLCJleHAiOjIxMTExNDE5MzAsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.HL8wZ0mfp4WQ7tOMICytdKEp0rxtzz3LXUcw0xe7yIw';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };