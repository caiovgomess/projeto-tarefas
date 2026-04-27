// =====================================================================
// supabase.js — Cliente do Supabase
// =====================================================================
// Diferente do frontend, no backend criamos UM cliente Supabase POR
// requisição, configurado com o JWT do usuário que está chamando.
// Isso faz o RLS (Row Level Security) funcionar corretamente: o banco
// reconhece "ah, é o usuário X chamando" e aplica as policies dele.

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error('Faltando SUPABASE_URL ou SUPABASE_ANON_KEY no .env');
}

/**
 * Cria um cliente Supabase autenticado com o JWT do usuário.
 * Use isso dentro das rotas pra fazer queries que respeitam RLS.
 */
export function getSupabaseClient(jwt) {
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    global: {
      headers: {
        Authorization: `Bearer ${jwt}`,
      },
    },
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
