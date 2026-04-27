// =====================================================================
// api.ts — Chamadas HTTP pro backend
// =====================================================================
// Cada função aqui faz uma requisição pro backend Node.js. Antes de
// chamar, pegamos o JWT do usuário logado no Supabase e mandamos no
// header Authorization. O backend verifica o JWT e responde.

import { supabase } from './supabase';
import type { Task } from './types';

const API_URL = import.meta.env.VITE_API_URL;

/**
 * Pega o JWT do usuário logado pra mandar no header.
 * Se não tiver sessão ativa, lança erro.
 */
async function getAuthHeader(): Promise<{ Authorization: string }> {
  const { data } = await supabase.auth.getSession();
  if (!data.session) {
    throw new Error('Usuário não está logado');
  }
  return { Authorization: `Bearer ${data.session.access_token}` };
}

// ---------------------------------------------------------------------
// ✅ fetchTasks — listar tarefas (pronto, leia com calma)
// ---------------------------------------------------------------------
export async function fetchTasks(): Promise<Task[]> {
  const headers = await getAuthHeader();

  const response = await fetch(`${API_URL}/api/tasks`, {
    method: 'GET',
    headers,
  });

  if (!response.ok) {
    throw new Error('Falha ao carregar tarefas');
  }

  return response.json();
}


// ---------------------------------------------------------------------
// 🚧 TODO 5 — createTask — criar nova tarefa
// ---------------------------------------------------------------------
// O que essa função deve fazer:
//   1. Pegar os headers de auth com getAuthHeader()
//   2. Fazer um POST pra ${API_URL}/api/tasks com body { title }
//      Lembrar de adicionar 'Content-Type': 'application/json' nos headers
//      e fazer JSON.stringify({ title }) no body
//   3. Se !response.ok, lançar erro
//   4. Retornar a tarefa criada (response.json())
//
// Dica de código:
//   const response = await fetch(`${API_URL}/api/tasks`, {
//     method: 'POST',
//     headers: { ...headers, 'Content-Type': 'application/json' },
//     body: JSON.stringify({ title }),
//   });
//
export async function createTask(title: string): Promise<Task> {
  const headers = await getAuthHeader();

  const response = await fetch(`${API_URL}/api/tasks`, {
    method: 'POST',
    headers: {
      ...headers,
      'Content-Type': 'application/json',  // avisa que o body é JSON
    },
    body: JSON.stringify({ title }),       // converte objeto JS em string JSON
  });

  if (!response.ok) {
    throw new Error('Falha ao criar tarefa');
  }

  return response.json();
}

// ---------------------------------------------------------------------
// 🚧 TODO 6 — toggleTask — marcar/desmarcar como feita
// ---------------------------------------------------------------------
// O que essa função deve fazer:
//   1. Pegar os headers de auth
//   2. Fazer um PATCH pra ${API_URL}/api/tasks/${id} com body { is_done }
//   3. Tratar erro
//   4. Retornar a tarefa atualizada
//
export async function toggleTask(id: string, is_done: boolean): Promise<Task> {
  const headers = await getAuthHeader();

  const response = await fetch(`${API_URL}/api/tasks/${id}`, {
    method: 'PATCH',
    headers: {
      ...headers,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ is_done }),
  });

  if (!response.ok) {
    throw new Error('Falha ao atualizar tarefa');
  }

  return response.json();
}

// ---------------------------------------------------------------------
// 🚧 TODO 7 — deleteTask — deletar tarefa
// ---------------------------------------------------------------------
// O que essa função deve fazer:
//   1. Pegar os headers de auth
//   2. Fazer um DELETE pra ${API_URL}/api/tasks/${id}
//   3. Se !response.ok, lançar erro
//   4. Não precisa retornar nada (Promise<void>)
//
export async function deleteTask(id: string): Promise<void> {
  const headers = await getAuthHeader();

  const response = await fetch(`${API_URL}/api/tasks/${id}`, {
    method: 'DELETE',
    headers,
  });

  if (!response.ok) {
    throw new Error('Falha ao deletar tarefa');
  }

  // delete retorna 204 sem body, então não precisa fazer .json()
}
