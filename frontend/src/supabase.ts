import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || 'https://rpgsxiqomdwcszrzwnkf.supabase.co';
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_eGDq8-O374b8AioCTtFW3g_r3f-gHxX';

export const supabase = createClient(supabaseUrl, supabaseKey);
