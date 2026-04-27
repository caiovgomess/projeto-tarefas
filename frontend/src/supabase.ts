// =====================================================================
// supabase.ts — Cliente Supabase do FRONTEND
// =====================================================================
// No frontend, o Supabase é usado APENAS pra autenticação (signup, login,
// logout, e pegar o JWT atual). Tudo que é tarefa passa pelo backend.

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error(
    'Faltando VITE_SUPABASE_URL ou VITE_SUPABASE_ANON_KEY no .env do frontend'
  );
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
