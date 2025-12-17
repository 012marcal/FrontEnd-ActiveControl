import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { getApiErrorMessage } from "../../../utils/error";
import { useCreateCategoriaAtivo } from "../../../hooks/useCategoriasAtivo";
import {
  categoriaAtivoSchema,
  type CategoriaAtivoFormData,
} from "../../../schemas/categoriaAtivo";

type CreateCategoriaAtivoFormProps = {
  notify: (msg: string, severity: "success" | "error") => void;
  onSuccessClose: () => void;
  setIsLoading: (value: boolean) => void;
  setResetForm: (resetFn: () => void) => void;
};

export default function CategoriaAtivoForm({
  onSuccessClose,
  notify,
  setIsLoading,
  setResetForm,
}: CreateCategoriaAtivoFormProps) {
  const createCategoriaAtivo = useCreateCategoriaAtivo();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CategoriaAtivoFormData>({
    resolver: zodResolver(categoriaAtivoSchema),
  });

  useEffect(() => {
    setResetForm(() => reset);
  }, [reset, setResetForm]);

  const onSubmit = async (data: CategoriaAtivoFormData) => {
    setIsLoading(true);

    try {
      await createCategoriaAtivo.mutateAsync(data);

      notify("Categoria cadastrada com sucesso!", "success");

      reset();

      onSuccessClose();
    } catch (error: any) {
      notify(
        getApiErrorMessage(error, "Não foi possível cadastrar a categoria."),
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
      <div className="grid grid-cols-1 gap-4">
        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="nomeCategoria"
          >
            Nome da Categoria *
          </label>
          <input
            id="nomeCategoria"
            type="text"
            placeholder="Ex: Notebook, Desktop, Monitor, Impressora"
            autoFocus
            {...register("nomeCategoria")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.nomeCategoria && (
            <p className="text-sm text-red-700">
              {errors.nomeCategoria.message}
            </p>
          )}

          <p className="text-xs text-gray-500">
            Digite o nome da categoria para classificar os ativos (Ex:
            Equipamentos de TI, Móveis, Veículos)
          </p>
        </div>
      </div>
    </form>
  );
}
