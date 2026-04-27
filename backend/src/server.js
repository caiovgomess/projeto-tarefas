// =====================================================================
// server.js — Setup do servidor Express
// =====================================================================
// Esse arquivo é o ponto de entrada do backend. Ele:
// 1. Carrega as variáveis de ambiente do .env
// 2. Cria a aplicação Express
// 3. Habilita CORS pra o frontend conseguir chamar
// 4. Habilita JSON no body das requisições
// 5. Registra as rotas de tasks
// 6. Sobe o servidor numa porta

import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import { tasksRouter } from './tasks.js';

const app = express();

// CORS — permite o frontend (localhost:5173) chamar essa API
app.use(cors({
  origin: 'http://localhost:5173',
}));

// Permite ler JSON no corpo das requisições (req.body)
app.use(express.json());

// Rota de "vivo?" — útil pra testar se o servidor está no ar
app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

// Todas as rotas de tarefas começam com /api/tasks
app.use('/api/tasks', tasksRouter);

// Sobe o servidor
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`🚀 Backend rodando em http://localhost:${PORT}`);
  console.log(`   Teste: http://localhost:${PORT}/health`);
});
