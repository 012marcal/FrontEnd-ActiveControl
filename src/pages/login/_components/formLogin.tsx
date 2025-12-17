import { useAuth } from "../../../contexts/useAuth";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import z from "zod";
import logo from "../../../assets/logo.png";
import SnackBarLogin from "./snackBarLogin";
import { useState } from "react";
import type { AxiosError } from "axios";
import { zodResolver } from "@hookform/resolvers/zod";

// import loginImage from "../../../assets/login.jpg";

const signInSchema = z.object({
  email: z.email("Digite um email válido"),
  password: z.string().min(2, "No mínimo 2 caracteres"),
});

type SignInSchema = z.infer<typeof signInSchema>;

export default function FormLogin() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInSchema>({
    resolver: zodResolver(signInSchema),
  });
  const { login } = useAuth();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  const [snackMessage, setSnackMessage] = useState("");

  async function handleSignIn({ email, password }: SignInSchema) {
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      const axiosErr = err as AxiosError<{ message?: string; error?: string }>;

      const apiMessage =
        axiosErr?.response?.data?.message ||
        axiosErr?.response?.data?.error ||
        axiosErr.message ||
        "Não foi possível fazer login. Tente novamente.";

      setSnackMessage(apiMessage);
      setOpen(true);
    }
  }

  return (
    <div className="flex flex-col lg:h-full lg:w-full lg:gap-14 px-6 py-12 bg-white rounded-2xl lg:rounded-none">
      <div className="sm:mx-auto sm:w-full sm:max-w-sm lg:max-w-xl lg:mt-20">
        <img
          src={logo}
          alt="login"
          className="mx-auto h-14 sm:h-20 md:h-28 lg:w-full w-auto"
        />
      </div>
      <div className="sm:mx-auto sm:w-full sm:max-w-sm lg:max-w-md">
        <h2 className="mt-10 lg:mt-0 text-center text-2xl font-bold">Login</h2>
        <form onSubmit={handleSubmit(handleSignIn)} className="space-y-8 mt-10">
          <div>
            <label htmlFor="email" className="block text-sm font-medium ">
              Email
            </label>
            <div className="mt-2">
              <input
                id="email"
                type="email"
                placeholder="Digite seu email"
                required
                {...register("email")}
                className="rounded-md w-full block text-base px-4 py-1.5 outline-none border border-zinc-400 focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out sm:text-md"
              />

              {errors.email && (
                <p className="mt-1 text-sm text-red-700">
                  {errors.email.message}
                </p>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="password" className="block text-sm font-medium ">
                Senha
              </label>
            </div>
            <div className="mt-2">
              <input
                id="password"
                type="password"
                placeholder="Digite sua senha"
                required
                {...register("password")}
                className="rounded-md w-full block text-base px-4 py-1.5 outline-none border border-zinc-400 focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out sm:text-md"
              />
            </div>
          </div>
          <div className="mt-12">
            <button
              type="submit"
              disabled={isSubmitting}
              className={`flex w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-75 justify-center rounded-md px-4 py-1.5 bg-black text-white hover:bg-slate-950/80 text-sm font-semibold 
                `}
            >
              {isSubmitting ? "Carregando..." : "Entrar"}
            </button>
          </div>
        </form>
      </div>
      <SnackBarLogin message={snackMessage} open={open} setOpen={setOpen} />
    </div>
  );
}
