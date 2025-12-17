import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import Button from "@mui/material/Button";
import type { Ativo } from "../../../../../types";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  desalocacaoFormData,
  type DesalocacaoFormData,
} from "../../../../../schemas/ativo";
import { getApiErrorMessage } from "../../../../../utils/error";
import {
  useDesalocaAtivoDepartamento,
  useDesalocaAtivoUsuario,
} from "../../../../../hooks/useAtivos";

type Values = {
  dataFim: string;
  motivoDesalocacao?: string;
};

type DesalocacaoFormProps = {
  notify: (msg: string, severity: "success" | "error") => void;
  onSuccessClose: () => void;
  setIsLoading: (value: boolean) => void;
  setResetForm: (resetFn: () => void) => void;
  ativo: any;
};

export default function DesalocaForm({
  onSuccessClose,
  notify,
  setIsLoading,
  setResetForm,
  ativo,
}: DesalocacaoFormProps) {
  const {
    control,
    handleSubmit,
    reset,
    register,
    formState: { errors },
  } = useForm<DesalocacaoFormData>({
    resolver: zodResolver(desalocacaoFormData),
    defaultValues: {
      dataFim: new Date().toISOString().split("T")[0],
      motivoDesalocacao: "",
    },
  });

  useEffect(() => {
    setResetForm(() => reset);
  }, [reset, setResetForm]);

  const desalocacaoAtivoUsuario = useDesalocaAtivoUsuario();
  const desalocacaoAtivoDepartamento = useDesalocaAtivoDepartamento();

  // useEffect(() => {
  //   reset({
  //     dataFim: new Date().toISOString().split("T")[0],
  //     motivoDesalocacao: "",
  //   });
  // }, [ativo, reset]);

  const onSubmit = async (data: DesalocacaoFormData) => {
    setIsLoading(true);

    if (ativo.responsavel.tipo === "Usuario") {
      try {
        await desalocacaoAtivoUsuario.mutateAsync({
          id: ativo.id,
          data: {
            dataFim: new Date(data.dataFim).toISOString(),
            // se o backend aceitar motivo:
            // motivoDesalocacao: data.motivoDesalocacao,
          },
        });
        notify("Ativo desalocado com sucesso!", "success");

        reset();

        onSuccessClose();
      } catch (error: any) {
        notify(
          getApiErrorMessage(error, "Não foi possível desalocar o ativo."),
          "error"
        );
      } finally {
        setIsLoading(false);
      }
    } else {
      try {
        await desalocacaoAtivoDepartamento.mutateAsync({
          id: ativo.id,
          data: {
            dataFim: new Date(data.dataFim).toISOString(),
            // se o backend aceitar motivo:
            // motivoDesalocacao: data.motivoDesalocacao,
          },
        });
        notify("Ativo desalocado com sucesso!", "success");

        reset();

        onSuccessClose();
      } catch (error: any) {
        notify(
          getApiErrorMessage(error, "Não foi possível desalocar o ativo."),
          "error"
        );
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <form
      id="form-dialog"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <div className="space-y-2">
        <label className="text-sm leading-none font-medium " htmlFor="dataFim">
          Data Final da Atribuição *
        </label>
        <input
          type="date"
          id="dataFim"
          className="w-full rounded-lg bg-gray-100 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          {...register("dataFim")}
        />
        {errors?.dataFim && (
          <p className="text-sm text-red-700">{errors.dataFim?.message}</p>
        )}
      </div>

      {/* Observações ou Motivo */}

      {/* <InputForm
            name={isDesalocar ? "motivoDesalocacao" : "observacoes"}
            label={isDesalocar ? "Motivo da Desalocação" : "Observações"}
            control={control}
            errors={errors}
            multiline
            rows={2}
            placeholder={
              isDesalocar
                ? "Ex: Transferência de setor, substituição, etc..."
                : "Informações adicionais sobre a atribuição..."
            }
          /> */}

      <div className="space-y-2">
        <label
          className="text-sm leading-none font-medium "
          htmlFor="motivoDesalocacao"
        >
          Motivo da Desalocação
        </label>
        <textarea
          id="motivoDesalocacao"
          rows={2}
          className="w-full rounded-lg bg-gray-100 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out resize-none"
          placeholder="Ex: Transferência de setor, substituição, etc..."
          {...register("motivoDesalocacao")}
        />
      </div>

      {/* <div className="flex gap-3 pt-2">
        <button
          type="button"
          onClick={() => {
            reset();
            onCancel();
          }}
          className="w-full cursor-pointer disabled:cursor-not-allowed rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-zinc-200"
          disabled={isSubmitting}
        >
          Cancelar
        </button>



        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer rounded-md bg-[#D4183D] px-4 py-2 text-sm font-bold text-white hover:bg-[#D4183D]/90"
        >
          {isSubmitting ? "Desalocando.." : "Desalocar"}
        </button>

    
      </div> */}
    </form>
  );
}
