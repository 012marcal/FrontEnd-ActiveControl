import { useContext } from "react";
import { AuthContext, type AuthContextType } from "../context/Auth";
// import { AuthContext } from "./AuthProvider";

// Hook para acessar facilmente o contexto
export const useAuth = (): AuthContextType => {
  const contextoUsuario = useContext(AuthContext);

  if (!contextoUsuario) {
    throw new Error("useAuth deve estar dentro do AuthProvider");
  }

  return contextoUsuario;
};
