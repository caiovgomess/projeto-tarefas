// =====================================================================
// tasks.js — Rotas REST das tarefas
// =====================================================================
// Aqui ficam as 4 rotas do CRUD:
//   GET    /api/tasks       → listar tarefas do usuário      [✅ pronto]
//   POST   /api/tasks       → criar tarefa                   [🚧 TODO 2]
//   PATCH  /api/tasks/:id   → atualizar (marcar feita)       [🚧 TODO 3]
//   DELETE /api/tasks/:id   → deletar tarefa                 [🚧 TODO 4]
//
// Todas precisam de autenticação (passam pelo middleware requireAuth).

import { Router } from 'express';
import { requireAuth } from './auth.js';
import { getSupabaseClient } from './supabase.js';

export const tasksRouter = Router();

// Aplica o middleware de auth em TODAS as rotas desse arquivo
tasksRouter.use(requireAuth);

// ---------------------------------------------------------------------
// ✅ GET /api/tasks — listar tarefas do usuário (pronto, leia com calma)
// ---------------------------------------------------------------------
tasksRouter.get('/', async (req, res) => {
  // Cria cliente Supabase usando o JWT do usuário (pra RLS funcionar)
  const supabase = getSupabaseClient(req.jwt);

  // RLS já filtra automaticamente pelas tarefas do usuário logado
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Erro ao listar tarefas:', error);
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});


// ---------------------------------------------------------------------
// 🚧 TODO 2 — POST /api/tasks — criar tarefa
// ---------------------------------------------------------------------
// O que essa rota deve fazer:
//   1. Pegar o `title` do corpo da requisição (req.body.title)
//   2. Validar: se title estiver vazio, retornar 400 com erro
//   3. Inserir no banco usando o cliente Supabase
//      Importante: passar `user_id: req.user.id` no insert
//   4. Retornar a tarefa criada com status 201
//
// Dica: pra inserir, use:
//   const { data, error } = await supabase
//     .from('tasks')
//     .insert({ title, user_id: req.user.id })
//     .select()           // pra retornar a linha criada
//     .single();          // pra retornar 1 objeto em vez de array
//
tasksRouter.post('/', async (req, res) => {
  const supabase = getSupabaseClient(req.jwt);
  const { title } = req.body;

  // Validação: título não pode ser vazio nem só espaços
  if (!title || !title.trim()) {
    return res.status(400).json({ error: 'Título é obrigatório' });
  }

  // Insere no banco; user_id vem do usuário autenticado (não do body!)
  const { data, error } = await supabase
    .from('tasks')
    .insert({ title: title.trim(), user_id: req.user.id })
    .select()       // pra retornar a linha criada
    .single();      // pra retornar 1 objeto em vez de array

  if (error) {
    console.error('Erro ao criar tarefa:', error);
    return res.status(500).json({ error: error.message });
  }

  res.status(201).json(data);  // 201 = "Created"
});


// ---------------------------------------------------------------------
// 🚧 TODO 3 — PATCH /api/tasks/:id — atualizar tarefa
// ---------------------------------------------------------------------
// O que essa rota deve fazer:
//   1. Pegar o `id` da URL (req.params.id) e o `is_done` do body
//   2. Atualizar a tarefa no Supabase usando .update().eq('id', id)
//   3. Retornar a tarefa atualizada
//
// Observação: você não precisa checar manualmente se a tarefa pertence ao
// usuário — o RLS faz isso. Se ele tentar atualizar tarefa de outro,
// o update simplesmente não vai pegar nenhuma linha.
//
// Dica:
//   const { data, error } = await supabase
//     .from('tasks')
//     .update({ is_done })
//     .eq('id', id)
//     .select()
//     .single();
//
tasksRouter.patch('/:id', async (req, res) => {
  const supabase = getSupabaseClient(req.jwt);
  const { id } = req.params;        // pega da URL (/api/tasks/AQUI)
  const { is_done } = req.body;     // pega do corpo da requisição

  const { data, error } = await supabase
    .from('tasks')
    .update({ is_done })            // só atualiza esse campo
    .eq('id', id)                   // onde id = id passado na URL
    .select()
    .single();

  if (error) {
    console.error('Erro ao atualizar tarefa:', error);
    return res.status(500).json({ error: error.message });
  }

  res.json(data);
});
// ---------------------------------------------------------------------
// 🚧 TODO 4 — DELETE /api/tasks/:id — deletar tarefa
// ---------------------------------------------------------------------
// O que essa rota deve fazer:
//   1. Pegar o `id` da URL (req.params.id)
//   2. Deletar do Supabase com .delete().eq('id', id)
//   3. Retornar status 204 (No Content) ou um JSON com sucesso
//
// Dica:
//   const { error } = await supabase
//     .from('tasks')
//     .delete()
//     .eq('id', id);
//
tasksRouter.delete('/:id', async (req, res) => {
  const supabase = getSupabaseClient(req.jwt);
  const { id } = req.params;

  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id);

  if (error) {
    console.error('Erro ao deletar tarefa:', error);
    return res.status(500).json({ error: error.message });
  }

  res.status(204).send();  // 204 = "No Content" (sucesso, sem corpo)
});