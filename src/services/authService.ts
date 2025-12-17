export const TOKEN_KEY = "token";
export const USER_KEY = "user";

// Verifica se já tem um token no localStorage (usuário logado)
export const isAuthenticated = () => localStorage.getItem(TOKEN_KEY) !== null;

// Pega o token do localStorage
export const getToken = () => localStorage.getItem(TOKEN_KEY);

// Salva o token (login)
export const login = (token: string) => {
  localStorage.setItem(TOKEN_KEY, token);
};

// Remove o token (logout)
export const logout = () => {
  localStorage.removeItem(TOKEN_KEY);
};

// export type User = {
//   usuarioId: number;
//   nomeCompleto: string;
//   email: string;
//   role: string;
// };

// export const getUser = (): User | null => {
//   const usuario = localStorage.getItem(USER_KEY);

//   return usuario ? JSON.parse(usuario) : null;
// };

// export const saveUser = (user: User) =>
//   localStorage.setItem(USER_KEY, JSON.stringify(user));
