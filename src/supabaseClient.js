import { createClient } from "@supabase/supabase-js";

// Replace these with your actual Supabase project URL and anon key
const supabaseUrl = "https://wgdjeungynsdhbdfwlii.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6IndnZGpldW5neW5zZGhiZGZ3bGlpIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYzMTMzODksImV4cCI6MjA3MTg4OTM4OX0.C2xim0ptuYYrbuNp5s4gP0ZRtZ9VlHFAnbiuD3_n2aw";

export const supabase = createClient(supabaseUrl, supabaseKey);
