// =====================================================================
// Tasks.tsx — Tela das tarefas
// =====================================================================
// Esse componente está completo. Ele só USA as funções de api.ts.
// Quando você completar os TODOs em api.ts, essa tela passa a funcionar
// 100%. Não precisa mexer aqui (só se quiser polir a UI).

import { useEffect, useState } from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from './supabase';
import {
  fetchTasks,
  createTask,
  toggleTask,
  deleteTask,
} from './api';
import type { Task } from './types';

type Props = {
  user: User;
};

export function Tasks({ user }: Props) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  // Carrega tarefas ao montar o componente
  useEffect(() => {
    loadTasks();
  }, []);

  async function loadTasks() {
    try {
      const data = await fetchTasks();
      setTasks(data);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro desconhecido');
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;

    try {
      const task = await createTask(newTitle.trim());
      setTasks([task, ...tasks]);
      setNewTitle('');
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao criar');
    }
  }

  async function handleToggle(task: Task) {
    try {
      const updated = await toggleTask(task.id, !task.is_done);
      setTasks(tasks.map((t) => (t.id === task.id ? updated : t)));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao atualizar');
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteTask(id);
      setTasks(tasks.filter((t) => t.id !== id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao deletar');
    }
  }

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  return (
    <div>
      <header className="app-header">
        <div>
          <h1>Minhas tarefas</h1>
          <p className="muted">{user.email}</p>
        </div>
        <button className="secondary" onClick={handleLogout}>
          Sair
        </button>
      </header>

      <form className="form" onSubmit={handleAdd}>
        <h2>Nova tarefa</h2>
        <div className="form-row">
          <input
            type="text"
            placeholder="O que precisa ser feito?"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
          />
          <button type="submit">Adicionar</button>
        </div>
        {error && <p className="error">{error}</p>}
      </form>

      <div style={{ marginTop: 24 }}>
        {loading ? (
          <p className="muted">Carregando...</p>
        ) : tasks.length === 0 ? (
          <div className="empty">Nenhuma tarefa ainda. Crie a primeira!</div>
        ) : (
          <ul className="task-list">
            {tasks.map((task) => (
              <li
                key={task.id}
                className={`task-item ${task.is_done ? 'done' : ''}`}
              >
                <input
                  type="checkbox"
                  checked={task.is_done}
                  onChange={() => handleToggle(task)}
                />
                <span className="title">{task.title}</span>
                <button
                  className="danger"
                  onClick={() => handleDelete(task.id)}
                >
                  Excluir
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
