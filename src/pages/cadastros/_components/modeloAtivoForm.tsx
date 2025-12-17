import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { getApiErrorMessage } from "../../../utils/error";
import { useCreateModeloAtivo } from "../../../hooks/useModelosAtivo";
import {
  modeloAtivoSchema,
  type ModeloAtivoFormData,
} from "../../../schemas/modeloAtivo";

type ModeloAtivoFormProps = {
  notify: (msg: string, severity: "success" | "error") => void;
  onSuccessClose: () => void;
  setIsLoading: (value: boolean) => void;
  setResetForm: (resetFn: () => void) => void;
};

export default function ModeloAtivoForm({
  onSuccessClose,
  notify,
  setIsLoading,
  setResetForm,
}: ModeloAtivoFormProps) {
  const createModeloAtivo = useCreateModeloAtivo();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ModeloAtivoFormData>({
    resolver: zodResolver(modeloAtivoSchema),
    // defaultValues: {
    //   ufEmpresa: "", // garante que inicialmente não há valor selecionado
    // },
  });

  useEffect(() => {
    setResetForm(() => reset);
  }, [reset, setResetForm]);

  const onSubmit = async (data: ModeloAtivoFormData) => {
    setIsLoading(true);

    try {
      await createModeloAtivo.mutateAsync(data);

      notify("Modelo Ativo cadastrado com sucesso!", "success");

      reset();

      onSuccessClose();
    } catch (error: any) {
      notify(
        getApiErrorMessage(error, "Não foi possível cadastrar o modelo ativo."),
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
          <label className="text-sm leading-none font-medium " htmlFor="nome">
            Nome do Modelo *
          </label>
          <input
            id="nome"
            type="text"
            placeholder="Ex: Dell Latitude 5420, HP EliteBook 840"
            autoFocus
            {...register("nome")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.nome && (
            <p className="text-sm text-red-700">{errors.nome.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="fabricante"
          >
            Fabricante *
          </label>
          <input
            id="fabricante"
            type="text"
            placeholder="Ex: Dell, HP, Lenovo, Apple"
            {...register("fabricante")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.fabricante && (
            <p className="text-sm text-red-700">{errors.fabricante.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="especificacoes"
          >
            Especificações *
          </label>
          <textarea
            id="especificacoes"
            rows={4}
            className="w-full rounded-lg bg-gray-100 px-3 py-2 m-0 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out resize-none"
            placeholder="Ex: Processador Intel Core i5 11ª geração, 8GB RAM DDR4, 256GB SSD NVMe, Tela 14 polegadas Full HD"
            {...register("especificacoes")}
          />

          {errors.especificacoes && (
            <p className="text-sm text-red-700">
              {errors.especificacoes.message}
            </p>
          )}
          <p className="text-xs text-gray-500">
            Descreva as principais características técnicas do modelo
            (processador, memória, armazenamento, etc.)
          </p>
        </div>
      </div>
    </form>
  );
}
