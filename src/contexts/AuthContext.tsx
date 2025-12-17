import { useState, useEffect } from "react";
import {
  login as guardarToken,
  logout as apagarToken,
  getToken,
} from "../services/authService";

import { AuthContext } from "../constants/Auth";
import api from "../services/api";

// const loginTeste = {
//   email: "teste@activecontrol.com",
//   password: "activecontrol",
// };

// const emailTeste = import.meta.env.VITE_EMAIL;
// const passwordTeste = import.meta.env.VITE_PASSWORD;

// const emailTeste = import.meta.env.VITE_EMAIL;
// const passwordTeste = import.meta.env.VITE_PASSWORD;

// export const AuthProvider = ({ children }: IAuthProvider) => {
//   const [user, setUser] = useState<IUser | null>();
//   const [loading, setLoading] = useState(true);

//   // Verifica se há token no localStorage quando a aplicação carrega
//   useEffect(() => {
//     const token = getToken();
//     if (token) {
//       // Aqui você poderia validar o token com a API e obter os dados reais do usuário
//       setUser({ name: "Active" });
//     }
//     setLoading(false);
//   }, []);

//   // Função de login
//   const authenticated = async (email: string, password: string) => {
//     // Em produção: faça uma chamada à API de login e receba { token, user }
//     const token = "jwt-token-de-exemplo";
//     const loggedUser = { name: "Active", email };

//     if (email === emailTeste && password === passwordTeste) {
//       localStorage.setItem(TOKEN_KEY, token);
//       setUser(loggedUser);
//     } else {
//       const messageError = { message: "Credenciais inválidas." };
//       throw new Error(messageError.message);
//     }

//     // localStorage.setItem(TOKEN_KEY, token);
//     // setUser(loggedUser);
//   };

//   // Função de logout
//   const logout = () => {
//     localStorage.removeItem(TOKEN_KEY);
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         isAuthenticated: !!user,
//         user,
//         loading,
//         authenticated,
//         logout,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };

export const AuthProvider = ({ children }: any) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Verifica se há token no localStorage quando a aplicação carrega
  useEffect(() => {
    const token = getToken();

    if (!token) {
      setLoading(false);
      return;
      // setUser({ name: "Active" });
    }
    api
      .get(`/v1/Auth/me/`)
      .then((response) => setUser(response.data))
      .catch(() => {
        apagarToken();
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  // Função de login
  const login = async (email: string, password: string): Promise<void> => {
    // Em produção: faça uma chamada à API de login e receba { token, user }
    // const token = "jwt-token-de-exemplo";
    // const loggedUser = { name: "Active", email };

    // if (email === emailTeste && password === passwordTeste) {
    //   localStorage.setItem(TOKEN_KEY, token);
    //   setUser(loggedUser);
    // } else {
    //   const messageError = { message: "Credenciais inválidas." };
    //   throw new Error(messageError.message);
    // }

    const response = await api.post("/v1/Auth/Login", {
      email,
      senha: password,
    });

    const { token } = response.data;

    guardarToken(token);

    const usuario = await api.get(`/v1/Auth/me/`);

    setUser(usuario.data);

    // const responseUser = await api.get(`/v1/Usuario/${usuarioId}`);

    // try {
    //   const response = await api.post("/login", { email, password });

    //   const { token, user } = response.data;
    //   localStorage.setItem(TOKEN_KEY, token);
    //   setUser(user);
    // } catch (error) {
    //   console.error("Erro no login:", error);
    //   throw error;
    // }

    // localStorage.setItem(TOKEN_KEY, token);
    // setUser(loggedUser);
  };

  // Função de logout
  const logout = () => {
    apagarToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated: !!user, user, loading, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
};
