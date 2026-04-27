// =====================================================================
// types.ts — Tipos compartilhados do frontend
// =====================================================================
// O TypeScript usa esses tipos pra te avisar quando você tenta acessar
// uma propriedade que não existe, ou passar um tipo errado pra função.

export type Task = {
  id: string;
  user_id: string;
  title: string;
  is_done: boolean;
  created_at: string;
};
