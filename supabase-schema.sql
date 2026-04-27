-- =====================================================================
-- Schema do banco — rodar no SQL Editor do Supabase
-- =====================================================================
-- Esse script cria a tabela `tasks` e configura Row Level Security (RLS)
-- pra que cada usuário só consiga acessar suas próprias tarefas.

-- Tabela de tarefas
create table if not exists public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  is_done boolean not null default false,
  created_at timestamptz not null default now()
);

-- Index pra acelerar queries por usuário
create index if not exists tasks_user_id_idx on public.tasks(user_id);

-- Habilita Row Level Security na tabela
alter table public.tasks enable row level security;

-- =====================================================================
-- POLICIES (regras de acesso)
-- =====================================================================
-- Cada policy responde uma pergunta: "esse usuário pode fazer essa
-- operação nessa linha?" Sem policy, a operação é negada por padrão.
-- A função auth.uid() retorna o ID do usuário autenticado.

-- ✅ Policy 1: SELECT — usuário pode ver SUAS tarefas (essa já está pronta)
create policy "Users can view own tasks"
  on public.tasks
  for select
  using (auth.uid() = user_id);


-- =====================================================================
-- 🚧 TODO 8 — completar as 3 policies abaixo (Bloco 5 do roadmap)
-- =====================================================================
-- Siga o padrão da Policy 1. Algumas dicas:
--   - Para INSERT, use `with check` no lugar de `using`
--   - Para UPDATE e DELETE, use `using` (igual SELECT)
--   - Sempre comparando auth.uid() com user_id

-- TODO Policy 2: INSERT — usuário só pode inserir tarefa onde user_id seja
-- igual ao próprio id dele (impede injetar tarefa em nome de outro):
--
-- create policy "Users can insert own tasks"
--   on public.tasks
--   for insert
--   with check (___ = ___);


-- TODO Policy 3: UPDATE — usuário só pode atualizar suas próprias tarefas:
--
-- create policy "Users can update own tasks"
--   on public.tasks
--   for update
--   using (___ = ___);


-- TODO Policy 4: DELETE — usuário só pode deletar suas próprias tarefas:
--
-- create policy "Users can delete own tasks"
--   on public.tasks
--   for delete
--   using (___ = ___);


-- =====================================================================
-- Como testar se funcionou:
-- 1. Crie 2 usuários diferentes pelo app
-- 2. Cada um cria 2 tarefas
-- 3. Cada um deveria ver SÓ as próprias 2 tarefas, nunca as do outro
-- 4. Se um usuário ver as tarefas do outro: alguma policy está faltando
-- =====================================================================
