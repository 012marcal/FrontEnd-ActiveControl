import { createContext, useState } from "react";
import { type IContext, type IAuthProvider, } from "./types";

export const AuthContext = createContext<IContext>({} as IContext);

// export const AuthProvider = ({ children }: IAuthProvider) => {
//   const [user, setUser] = useState<IUser | null>();

//   // Função de login
//   const login = async (email: string, password: string) => {
//     // Em produção: faça uma chamada à API de login e receba { token, user }
//     const token = "jwt-token-de-exemplo";
//     const loggedUser = { name: "Active Control", email };

//     if (email === emailTeste && password === passwordTeste) {
//       return localStorage.setItem(TOKEN_KEY, token), setUser(loggedUser);
//     } else {
//       return console.info("Credencias invalidas.");
//     }
//   };

//   // Função de logout
//   const logout = () => {
//     localStorage.removeItem(TOKEN_KEY);
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ ...user, login, logout }}>{children}</AuthContext.Provider>
//   );
// };
