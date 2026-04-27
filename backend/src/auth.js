// =====================================================================
// auth.js — Middleware de autenticação
// =====================================================================
// "Middleware" é uma função que roda ANTES da rota propriamente dita.
// Esse aqui pega o JWT que o frontend manda no header e:
//   1. Verifica se o JWT é válido (pergunta pro Supabase)
//   2. Se sim: anexa o usuário e o JWT na requisição (req.user, req.jwt)
//      e chama next() pra rota seguir
//   3. Se não: retorna 401 Unauthorized e barra a requisição
//
// Toda rota que tiver `requireAuth` antes vai exigir JWT válido.

import { createClient } from '@supabase/supabase-js';

const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY,
  { auth: { persistSession: false } }
);

export async function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Token ausente' });
  }

  const jwt = authHeader.replace('Bearer ', '');

  // Pergunta pro Supabase se esse JWT é válido e quem é o usuário
  const { data, error } = await supabaseAdmin.auth.getUser(jwt);

  if (error || !data.user) {
    return res.status(401).json({ error: 'Token inválido' });
  }

  // Anexa info na requisição pra rota usar
  req.user = data.user;
  req.jwt = jwt;

  next(); // segue pra rota
}
