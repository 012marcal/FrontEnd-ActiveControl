// import { useState } from "react";
import FormLogin from "./login/_components/formLogin";
import loginImage from "../assets/login.jpg";

function Login() {
  return (
    <div className="relative flex w-full h-screen bg-zinc-200 p-2 md:p-0">
      {/* Imagem fica atrás no celular/tablet */}
      <img
        src={loginImage}
        alt="login"
        className="absolute inset-0 w-full h-full object-cover z-0 lg:static lg:w-1/2 lg:h-full lg:flex"
      />

      {/* Form com z maior para ficar acima da imagem */}
      <div className="relative z-10 w-full flex items-center justify-center lg:w-1/2">
        <FormLogin />
      </div>
    </div>
  );
}

// function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const { login } = useAuth();
//   const navigate = useNavigate();

//   const handleSubmit = async (e: any) => {
//     e.preventDefault();
//     try {
//       await login(email, password); // autenticação JWT
//       navigate("/dashboard"); // redireciona após login
//     } catch (err) {
//       console.error("Falha no login", err);
//       alert("Credenciais inválidas. Tente novamente!");
//     }
//   };

//   return (
//     <div>
//       <h1>Login</h1>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="email"
//           placeholder="Email"
//           value={email}
//           onChange={(e) => setEmail(e.target.value)}
//           required
//         />
//         <input
//           type="password"
//           placeholder="Senha"
//           value={password}
//           onChange={(e) => setPassword(e.target.value)}
//           required
//         />
//         <button type="submit">Entrar</button>
//       </form>
//     </div>
//   );
// }

export default Login;
