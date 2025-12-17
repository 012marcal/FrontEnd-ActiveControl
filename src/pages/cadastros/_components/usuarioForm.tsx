import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { formatCPF } from "../../../utils/format";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { getApiErrorMessage } from "../../../utils/error";
import { useCreateUsuario, useUsuariosQuery } from "../../../hooks/useUsuarios";
import { usuarioSchema, type UsuarioFormData } from "../../../schemas/usuario";
import SelectItem from "../../../components/SelectItem";

const ROLES = [
  { id: 1, nome: "Usuário" },
  { id: 2, nome: "Gerente" },
];

type UsuarioFormProps = {
  notify: (msg: string, severity: "success" | "error") => void;
  onSuccessClose: () => void;
  setIsLoading: (value: boolean) => void;
  setResetForm: (resetFn: () => void) => void;
};
export default function UsuarioForm({
  onSuccessClose,
  notify,
  setIsLoading,
  setResetForm,
}: UsuarioFormProps) {
  const createUsuario = useCreateUsuario();

  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<UsuarioFormData>({
    resolver: zodResolver(usuarioSchema),
    defaultValues: {
      role: null, // garante que inicialmente não há valor selecionado
    },
  });

  useEffect(() => {
    setResetForm(() => reset);
  }, [reset, setResetForm]);

  const onSubmit = async (data: UsuarioFormData) => {
    setIsLoading(true);

    try {
      await createUsuario.mutateAsync({
        ...data,
        cpf: data.cpf.replace(/\D/g, ""),
      });
      notify("Usuário cadastrado com sucesso!", "success");

      reset();

      onSuccessClose();
    } catch (error: any) {
      notify(
        getApiErrorMessage(error, "Não foi possível cadastrar o usuário."),
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      id="form-dialog"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2 md:col-span-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="nomeCompleto"
          >
            Nome Completo *
          </label>
          <input
            id="nomeCompleto"
            type="text"
            placeholder="Nome Completo"
            autoFocus
            {...register("nomeCompleto")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.nomeCompleto && (
            <p className="text-sm text-red-700">
              {errors.nomeCompleto.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm leading-none font-medium " htmlFor="cpf">
            CPF *
          </label>
          <input
            id="cpf"
            type="text"
            placeholder="000.000.000-00"
            maxLength={14}
            {...register("cpf")}
            onChange={(e) => {
              e.target.value = formatCPF(e.target.value);
            }}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.cpf && (
            <p className="text-sm text-red-700">{errors.cpf.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm leading-none font-medium " htmlFor="email">
            Email *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="empresa@example.com"
            {...register("email")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.email && (
            <p className="text-sm text-red-700">{errors.email.message}</p>
          )}
        </div>

        {/* <div className="space-y-2">
          <label className="text-sm leading-none font-medium " htmlFor="senha">
            Senha *
          </label>
          <input
            id="cnpj"
            type="text"
            inputMode="numeric"
            placeholder="00.000.000/0000-00"
            required
            maxLength={18}
            {...register("cnpj")}
            // value={formatCNPJ(cnpj)}
            onChange={(e) => {
              e.target.value = formatCNPJ(e.target.value);
            }}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.cnpj && (
            <p className="text-sm text-red-700">{errors.cnpj.message}</p>
          )}
        </div> */}

        <div className="space-y-2">
          <label className="text-sm leading-none font-medium" htmlFor="senha">
            Senha *
          </label>
          <div className="relative">
            <input
              id="senha"
              type={showPassword ? "text" : "password"}
              placeholder="Digite a senha"
              {...register("senha", {
                required: "Senha é obrigatória",
                minLength: {
                  value: 6,
                  message: "Senha deve ter no mínimo 6 caracteres",
                },
              })}
              className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
            >
              {showPassword ? (
                <VisibilityOffIcon className="h-4 w-4" sx={{ fontSize: 16 }} />
              ) : (
                <VisibilityIcon className="h-4 w-4" sx={{ fontSize: 16 }} />
              )}
            </button>
          </div>
          {errors.senha && (
            <p className="text-sm text-red-700">{errors.senha.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm leading-none font-medium " htmlFor="role">
            Função/Perfil *
          </label>

          <SelectItem
            name="role"
            label="Função/Perfil *"
            placeholder="Selecione a função"
            emptyMessage="Nenhuma função cadastrada"
            control={control}
            errors={errors}
            options={ROLES}
            getOptionLabel={(role) => role.nome}
            getOptionValue={(role) => Number(role.id)}
            // getOptionIcon={() => <BuildingIcon />}
            // ou icon={<BuildingIcon />}
          />

          {errors.role && (
            <p className="text-sm text-red-700 mt-1">{errors.role.message}</p>
          )}
        </div>
      </div>
    </form>
  );
}
