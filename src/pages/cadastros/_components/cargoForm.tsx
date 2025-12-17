import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { formatCBO } from "../../../utils/format";
import { zodResolver } from "@hookform/resolvers/zod";

import { getApiErrorMessage } from "../../../utils/error";
import { useCreateCargo } from "../../../hooks/useCargos";
import { cargoSchema, type CargoFormData } from "../../../schemas/cargo";

type CargoFormProps = {
  notify: (msg: string, severity: "success" | "error") => void;
  onSuccessClose: () => void;
  setIsLoading: (value: boolean) => void;
  setResetForm: (resetFn: () => void) => void;
};
export default function CargoForm({
  onSuccessClose,
  notify,
  setIsLoading,
  setResetForm,
}: CargoFormProps) {
  const createCargo = useCreateCargo();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CargoFormData>({
    resolver: zodResolver(cargoSchema),
    // defaultValues: {
    //   cbo: "", // garante que inicialmente não há valor selecionado
    // },
  });

  useEffect(() => {
    setResetForm(() => reset);
  }, [reset, setResetForm]);

  const onSubmit = async (data: CargoFormData) => {
    setIsLoading(true);

    try {
      await createCargo.mutateAsync({
        ...data,
        cbo: data.cbo.replace(/\D/g, ""),
      });

      notify("Cargo cadastrado com sucesso!", "success");

      reset();

      onSuccessClose();
    } catch (error: any) {
      notify(
        getApiErrorMessage(error, "Não foi possível cadastrar o cargo."),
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
            htmlFor="descricao"
          >
            Descrição do Cargo *
          </label>
          <input
            id="descricao"
            type="text"
            placeholder="Ex: Analista de Sistemas, Gerente de Projetos"
            autoFocus
            {...register("descricao")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.descricao && (
            <p className="text-sm text-red-700">{errors.descricao.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm leading-none font-medium " htmlFor="cbo">
            CBO - Classificação Brasileira de Ocupações *
          </label>
          <input
            id="cbo"
            type="text"
            placeholder="0000-00"
            maxLength={7}
            {...register("cbo")}
            onChange={(e) => {
              e.target.value = formatCBO(e.target.value);
            }}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.cbo && (
            <p className="text-sm text-red-700">{errors.cbo.message}</p>
          )}

          <p className="text-xs text-gray-500">
            Digite o código CBO com 6 dígitos. Exemplo: 2124-05 (Administrador
            de Banco de Dados)
          </p>
        </div>
      </div>
    </form>
  );
}
