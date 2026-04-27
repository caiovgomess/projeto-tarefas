# Projeto Lista de Tarefas — Intensivão de 5h

Seu primeiro full-stack: **React + TypeScript** no frontend, **Node.js + Express** no backend, **Supabase** como banco e auth.

## O que você vai construir

Um app onde cada usuário cria conta, faz login, e gerencia suas próprias tarefas (criar, marcar como feita, deletar). Cada pessoa só vê as suas — isso é o tal do **multi-tenant** com Row Level Security.

## Como tudo se conecta

```
[ Browser ]
    │
    │  login direto no Supabase (pega JWT)
    ▼
[ Frontend React ]
    │
    │  fetch() com header "Authorization: Bearer {JWT}"
    ▼
[ Backend Node.js / Express ]
    │
    │  cliente Supabase usando o JWT do usuário
    ▼
[ Supabase (PostgreSQL + RLS) ]
```

O frontend só faz login direto no Supabase pra simplificar. **Toda operação com tarefas passa pelo backend** — é lá que você vai escrever as rotas REST.

## Roadmap das 5 horas

### Bloco 1 — Setup (1h)
1. Criar conta no Supabase em `https://supabase.com` e criar um novo projeto (anote a senha do banco)
2. No painel, ir em **SQL Editor** → New query → colar o conteúdo de `supabase-schema.sql` → Run
3. No painel, ir em **Project Settings → API** e copiar:
   - `Project URL`
   - `anon public` key (essa vai pro frontend)
   - `service_role` key (essa vai pro backend — **NUNCA** mostre essa pro frontend)
4. **Backend:** entrar em `backend/`, copiar `.env.example` pra `.env`, preencher, rodar `npm install`, depois `npm run dev` (sobe na porta 3001)
5. **Frontend:** abrir outro terminal, entrar em `frontend/`, copiar `.env.example` pra `.env`, preencher, rodar `npm install`, depois `npm run dev` (sobe na porta 5173)
6. Abrir `http://localhost:5173` — você verá a tela de login

### Bloco 2 — Auth (1h)
- Abrir `frontend/src/Auth.tsx`
- A função de **login já está pronta**, leia ela com calma
- 🚧 **TODO 1:** completar a função `handleSignUp` em `Auth.tsx`
- Testar criando uma conta e fazendo login

### Bloco 3 — Backend: rotas POST, PATCH, DELETE (1h)
- Abrir `backend/src/tasks.js`
- A rota `GET /api/tasks` (listar tarefas) **já está pronta**, leia com calma
- 🚧 **TODO 2:** completar `POST /api/tasks` (criar tarefa)
- 🚧 **TODO 3:** completar `PATCH /api/tasks/:id` (marcar como feita)
- 🚧 **TODO 4:** completar `DELETE /api/tasks/:id`
- Testar via Postman / Insomnia / Thunder Client (extensão do VS Code)

### Bloco 4 — Frontend: chamadas pro backend (1h)
- Abrir `frontend/src/api.ts`
- A função `fetchTasks` **já está pronta**
- 🚧 **TODO 5, 6, 7:** completar `createTask`, `toggleTask`, `deleteTask`
- Testar o fluxo completo no navegador

### Bloco 5 — Segurança e teste (1h)
- 🚧 **TODO 8:** completar as 3 policies RLS faltando em `supabase-schema.sql` e rodar no Supabase
- Criar uma segunda conta e testar que ela não enxerga as tarefas da primeira
- Polir CSS, adicionar estado de "lista vazia"
- Respirar fundo, você acabou de fazer um full-stack 🎉

## Como rodar

Você precisa de **dois terminais** abertos ao mesmo tempo:

```bash
# Terminal 1
cd backend
npm install
npm run dev

# Terminal 2
cd frontend
npm install
npm run dev
```

## Estrutura

```
projeto-tarefas/
├── README.md                  ← você está aqui
├── supabase-schema.sql        ← SQL pra rodar no Supabase
│
├── backend/                   ← API REST em Node.js
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── server.js          (Express setup — completo)
│       ├── auth.js            (middleware JWT — completo)
│       ├── supabase.js        (cliente Supabase — completo)
│       └── tasks.js           (rotas — GET pronto, resto é TODO)
│
└── frontend/                  ← React + TypeScript
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    ├── index.html
    ├── .env.example
    └── src/
        ├── main.tsx           (entrada — completo)
        ├── App.tsx            (estado de login — completo)
        ├── index.css          (estilos — completo)
        ├── supabase.ts        (cliente Supabase só pra auth — completo)
        ├── types.ts           (tipos TS — completo)
        ├── api.ts             (chamadas pro backend — fetchTasks pronto, resto é TODO)
        ├── Auth.tsx           (login pronto, signup é TODO)
        └── Tasks.tsx          (componente da lista — completo, só usa api.ts)
```

## Dicas pra não travar

- **Console do navegador** (F12 → Console) é seu melhor amigo. Quase todo erro aparece lá.
- **Console do backend** (terminal onde rodou `npm run dev`) mostra erros do servidor.
- Se o frontend não conecta no backend, confira se o backend está rodando na porta 3001 e se o CORS está configurado (já está em `server.js`).
- Se uma query do Supabase não retorna nada, é quase sempre RLS bloqueando. Confira as policies.
- Pra ver o que tem no banco, use **Table Editor** no Supabase.
- **Nunca** copie a `service_role` key pro frontend. Só a `anon public` vai lá.

## Próximos passos (depois)

1. Adicionar Tailwind CSS no frontend
2. Adicionar React Router
3. Trocar `fetch` por `axios` ou `react-query`
4. Migrar backend pra TypeScript
5. Deploy: Vercel (frontend) + Railway/Render (backend) + Supabase (já está no ar)

Bora!
