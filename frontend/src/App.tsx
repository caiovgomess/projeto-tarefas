// =====================================================================
// App.tsx — Componente raiz
// =====================================================================
// Essa é a "porteira" do app: decide se mostra a tela de login (Auth) ou
// a tela das tarefas (Tasks), baseado em ter sessão ativa no Supabase.

import { useEffect, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import { supabase } from './supabase';
import { Auth } from './Auth';
import { Tasks } from './Tasks';

export function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Pega a sessão atual ao carregar a página
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setLoading(false);
    });

    // Escuta mudanças (login, logout, refresh de token)
    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, newSession) => {
        setSession(newSession);
      }
    );

    return () => subscription.subscription.unsubscribe();
  }, []);

  if (loading) {
    return <p className="muted">Carregando...</p>;
  }

  // Sem sessão: mostra login. Com sessão: mostra tarefas.
  return session ? <Tasks user={session.user} /> : <Auth />;
}
