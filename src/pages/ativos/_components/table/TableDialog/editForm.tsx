import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import Select from "@mui/material/Select";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";

import { RadioGroup } from "@mui/material";

import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import type {
  Ativo,
  AtivoDepartamentoDto,
  AtivoUsuarioDto,
} from "../../../../../types";
import { useUsuariosQuery } from "../../../../../hooks/useUsuarios";
import { useDepartamentosQuery } from "../../../../../hooks/useDepartamentos";

import PersonIcon from "@mui/icons-material/Person";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ComputerIcon from "@mui/icons-material/Computer";
import SelectItem from "../../../../../components/SelectItem";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  atribuicaoFormData,
  type AtribuicaoFormData,
} from "../../../../../schemas/ativo";
import { getApiErrorMessage } from "../../../../../utils/error";
import {
  useDesalocaAtivoUsuario,
  useUpdateAtivoUsuario,
} from "../../../../../hooks/useAtivos";

type Values = {
  tipoResponsavel: "Usuario" | "Departamento";
  responsavelId: number | null;
  dataInicio: string;
  observacoes: string;
  dataFim: string | null;
};

type EditFormProps = {
  notify: (msg: string, severity: "success" | "error") => void;
  onSuccessClose: () => void;
  setIsLoading: (value: boolean) => void;
  setResetForm: (resetFn: () => void) => void;
  ativo: any;
};

export default function EditForm({
  onSuccessClose,
  notify,
  setIsLoading,
  setResetForm,
  ativo,
}: EditFormProps) {
  const { data: usuarios = [] } = useUsuariosQuery();
  const { data: departamentos = [] } = useDepartamentosQuery();

  const {
    control,
    handleSubmit,
    reset,
    register,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AtribuicaoFormData>({
    resolver: zodResolver(atribuicaoFormData),

    defaultValues: {
      tipoResponsavel: "Usuario",
      responsavelId: null,
      dataInicio: new Date().toISOString().split("T")[0],
      observacoes: "",
      dataFim: "",
    },
  });

  const tipoResponsavel = watch("tipoResponsavel");


  useEffect(() => {
    if (!usuarios.length || !departamentos.length) return;

    const r = ativo?.responsavel;

    reset({
      tipoResponsavel: r?.tipo ?? "Usuario",
      responsavelId: r?.id ? Number(r.id) : null,
      dataInicio: r?.dataInicial
        ? r.dataInicial.split("T")[0]
        : new Date().toISOString().split("T")[0],
      observacoes: "",
      dataFim: null,
    });
  }, [ativo, usuarios.length, departamentos.length, reset]);

  useEffect(() => {
    const currentId = watch("responsavelId");

    if (!currentId) return;

    if (tipoResponsavel === "Usuario") {
      const exists = usuarios?.some((u) => u.id === Number(currentId));
      if (!exists) setValue("responsavelId", null);
    }

    if (tipoResponsavel === "Departamento") {
      const exists = departamentos?.some((d) => d.id === Number(currentId));
      if (!exists) setValue("responsavelId", null);
    }
  }, [tipoResponsavel, usuarios, departamentos]);

  const editAtivoUsuario = useUpdateAtivoUsuario();

  const onSubmit = async (data: AtribuicaoFormData) => {
    setIsLoading(true);

    try {
      await editAtivoUsuario.mutateAsync(ativo.id);
      notify("Ativo editado com sucesso!", "success");

      reset();

      onSuccessClose();
    } catch (error: any) {
      notify(
        getApiErrorMessage(error, "Não foi possível editar o ativo."),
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
      <div className="space-y-3">
        <label
          className="text-sm leading-none font-medium "
          htmlFor={tipoResponsavel === "Usuario" ? "Usuario" : "Departamento"}
        >
          Tipo de Responsável *
        </label>
        <Controller
          name="tipoResponsavel"
          control={control}
          rules={{ required: "Selecione o tipo de responsável" }}
          render={({ field }) => (
            <RadioGroup
              value={field.value}
              onChange={field.onChange}
              row
              className="w-full flex justify-between gap-4"
            >
              <FormControlLabel
                value="Usuario"
                control={
                  <Radio
                    id="Usuario"
                    sx={{
                      "& .MuiSvgIcon-root": {
                        fontSize: 16,
                      },
                    }}
                    color="primary"
                  />
                }
                label={
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <PersonIcon
                      className="text-blue-700"
                      fontSize="small"
                      sx={{ fontSize: 16 }}
                    />
                    Usuário
                  </div>
                }
              />
              <FormControlLabel
                value="Departamento"
                control={
                  <Radio
                    id="Departamento"
                    sx={{
                      "& .MuiSvgIcon-root": {
                        fontSize: 16,
                      },
                    }}
                    color="secondary"
                  />
                }
                label={
                  <div className="flex items-center gap-2 text-sm font-bold">
                    <CorporateFareIcon
                      className="text-purple-700"
                      fontSize="small"
                      sx={{ fontSize: 16 }}
                    />
                    Departamento
                  </div>
                }
              />
            </RadioGroup>
          )}
        />
        {errors.tipoResponsavel && (
          <p className="text-red-700">{errors.tipoResponsavel.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium">
          {tipoResponsavel === "Usuario" ? "Usuário *" : "Departamento *"}
        </label>

        {tipoResponsavel === "Usuario" ? (
          <SelectItem
            name="responsavelId"
            placeholder="Selecione o usuário"
            control={control}
            errors={errors}
            options={usuarios}
            emptyMessage="Nenhum usuário cadastrado"
            getOptionLabel={(u) => u.nomeCompleto}
            getOptionValue={(u) => Number(u.id)}
          />
        ) : (
          <SelectItem
            name="responsavelId"
            placeholder="Selecione o departamento"
            control={control}
            errors={errors}
            options={departamentos}
            emptyMessage="Nenhum departamento cadastrado"
            getOptionLabel={(d) => d.nome}
            getOptionValue={(d) => Number(d.id)}
          />
        )}

        {errors.responsavelId && (
          <p className="text-red-700">{errors.responsavelId.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label
          className="text-sm leading-none font-medium "
          htmlFor="dataInicio"
        >
          Data Inicial da Atribuição *
        </label>
        <input
          type="date"
          id="dataInicio"
          className="w-full rounded-lg bg-gray-100 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          {...register("dataInicio")}
        />
        {errors.dataInicio && (
          <p className="text-red-700">{errors.dataInicio.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <label
          className="text-sm leading-none font-medium "
          htmlFor="observacoes"
        >
          Observações
        </label>
        <textarea
          id="observacoes"
          rows={2}
          className="w-full rounded-lg bg-gray-100 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out resize-none"
          placeholder="Informações adicionais sobre a atribuição..."
          {...register("observacoes")}
        />
      </div>

      {/* Botões */}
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
          className="w-full disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer rounded-md bg-black px-4 py-2 text-sm font-bold text-white hover:bg-zinc-700"
        >
          {isSubmitting ? "Salvando..." : "Salvar"}
        </button>


      </div> */}
    </form>
  );
}
