import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://osxqbjfwzhpcxniktrxt.supabase.co';
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im9zeHFiamZ3emhwY3huaWt0cnh0Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDYzNzgyMjAsImV4cCI6MjA2MTk1NDIyMH0.Dd33QG99Wp14hpRTVHgmXuF_7rKimKcSWzuYOo9tuBw';

export const supabase = createClient(supabaseUrl, supabaseKey);







