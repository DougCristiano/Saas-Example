export type MockUser = {
  name: string;
  email: string;
  avatarUrl: string;
  role: "admin" | "member";
};

export type MockSession = {
  user: MockUser;
};

// Sessão fixa: não há backend de autenticação nesta fase, apenas dados para
// condicionar a UI (avatar, nome, botão de logout).
export const mockSession: MockSession = {
  user: {
    name: "Ana Torres",
    email: "ana.torres@empresa.com",
    avatarUrl: "",
    role: "admin",
  },
};
