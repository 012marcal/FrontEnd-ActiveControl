import { useEffect } from "react";
import { useForm } from "react-hook-form";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

import { formattedDate } from "../../../utils/format";

import PersonIcon from "@mui/icons-material/Person";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import WorkIcon from "@mui/icons-material/Work";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

import { styled } from "@mui/material/styles";

import { cargos, departamentos } from "../../../types/TypesUsersManagement";
import SelectItem from "../../../components/SelectItem";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
    width: "520px",
  },
  // "& .MuiDialogActions-root": {
  //   padding: theme.spacing(1),
  // },
}));

type AtribuicaoForm = {
  departamentoId?: string;
  cargoId?: string;
  dataInicio?: string;
  observacoes?: string;

  dataFim?: string;
  motivoRemocao?: string;
};

type Mode =
  | "criar"
  | "editar"
  | "remover"
  | "desalocar"
  | "atribuir"
  | "deletar";

type PropsDialog = {
  mode: Mode;
  ativo: any;
  open: boolean;
  onClose: () => void;
  onSubmit: (data: AtribuicaoForm) => void;
  isSubmitting?: boolean;
};

export default function TableDialog({
  mode,
  ativo,
  open,
  onClose,
  onSubmit,
  isSubmitting,
}: PropsDialog) {
  const isDesalocar = mode === "remover";
  const today = new Date().toISOString().split("T")[0];

  const {
    control,
    handleSubmit,
    reset,
    register,
    // watch,
    // setValue,
    formState: { errors },
  } = useForm<AtribuicaoForm>({
    defaultValues: isDesalocar
      ? { dataFim: today, motivoRemocao: "" }
      : {
          cargoId: ativo?.vinculo?.cargoId || "",
          departamentoId:
            mode === "editar" ? ativo?.vinculo?.departamentoId || "" : "",
          dataInicio: ativo?.vinculo?.dataInicio || today,
          observacoes: "",
        },
  });

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];

    reset({
      cargoId: ativo?.vinculo?.cargoId || "",
      departamentoId:
        mode === "editar" ? ativo?.vinculo?.departamentoId || "" : "",
      dataInicio: ativo?.vinculo?.dataInicio || today,
      dataFim: "",
      observacoes: "",
      motivoRemocao: "",
    });
  }, [ativo, mode, reset]);

  // useEffect(() => {
  //   if (!isDesalocar && mode !== "editar") {
  //     setValue("departamentoId", "");
  //   }
  // }, [tipoResponsavel]);

  return (
    <BootstrapDialog open={open} onClose={onClose}>
      <DialogTitle sx={{ m: 0, p: 2 }}>
        <div className="text-lg leading-none font-semibold">
          {isDesalocar
            ? "Remover Vinculo de Departamento e Cargo"
            : mode === "editar"
            ? "Editar Departamento e Cargo"
            : "Vincular Departamento e Cargo"}
        </div>
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={(theme) => ({
            position: "absolute",
            right: 8,
            top: 8,
            color: theme.palette.grey[500],
          })}
        >
          <CloseIcon />
        </IconButton>
      </DialogTitle>

      <DialogContent dividers>
        {/* Informações do Ativo */}

        {ativo && (
          <div className="mb-4 p-3 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-700 mb-1">Usuário</div>
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
                <PersonIcon
                  className="w-4 h-4 text-gray-700"
                  // fontSize="small"
                  sx={{
                    fontSize: 16,
                  }}
                />
              </div>
              <div>
                <div className="text-sm">{ativo?.nome}</div>
                <div className="text-xs text-gray-500">{ativo?.email}</div>
              </div>
            </div>
          </div>
        )}

        {mode === "remover" && (
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg mb-4">
            <div className="text-sm text-gray-700 mb-2">Vínculo Atual</div>
            <div className="flex items-center gap-2 mb-4">
              <CorporateFareIcon
                className="w-4 h-4 text-purple-700"
                sx={{
                  fontSize: 18,
                }}
              />

              <div>
                <div className="text-sm">{ativo.vinculo.departamentoNome}</div>
                <div className="text-xs text-gray-500">Departamento</div>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <WorkIcon
                className="w-4 h-4 text-blue-700"
                sx={{
                  fontSize: 18,
                }}
              />

              <div>
                <div className="text-sm">{ativo.vinculo.cargoNome}</div>
                <div className="text-xs text-gray-500">Cargo</div>
              </div>
            </div>

            <div className="flex items-center gap-1 text-xs text-gray-500 pt-1 border-t-2 border-slate-200">
              <CalendarTodayIcon
                className="w-4 h-4 mt-1"
                sx={{
                  fontSize: 12,
                }}
              />

              <span className="mt-1">
                Vinculado em {formattedDate(ativo.vinculo.dataInicio)}
              </span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {!isDesalocar && (
            <>
              {/* Departamento */}
              {/* <DepartamentoSelect
                control={control}
                errors={errors}
                departamentos={departamentos}
              /> */}

              <SelectItem
                name="departamentoId"
                label="Departamento *"
                control={control}
                errors={errors}
                options={departamentos}
                icon={
                  <CorporateFareIcon
                    className="w-4 h-4 text-purple-700"
                    sx={{
                      fontSize: 18,
                    }}
                  />
                }
                rules={{ required: "Selecione um departamento" }}
                getOptionLabel={(opt: any) => opt.nome}
                getOptionValue={(opt: any) => opt.id}
              />

              {/* Responsável */}

              <SelectItem
                name="cargoId"
                label="Cargo *"
                control={control}
                errors={errors}
                options={cargos}
                icon={
                  <WorkIcon
                    className="w-4 h-4 text-blue-700"
                    sx={{
                      fontSize: 18,
                    }}
                  />
                }
                rules={{ required: "Selecione um cargo" }}
                getOptionLabel={(opt: any) => opt.nome}
                getOptionValue={(opt: any) => opt.id}
              />

              {/* <div className="space-y-2">
                <label className="text-sm leading-none font-medium ">
                  Cargo *
                </label>
                <Controller
                  name="cargoId"
                  control={control}
                  rules={{ required: "Selecione um cargo" }}
                  render={({ field }) => (
                    <select
                      {...field}
                      className="w-full rounded-lg bg-gray-100 px-3 py-2 text-sm"
                    >
                      <option value="" disabled hidden>
                        {`Selecione o cargo`}
                      </option>
                      {cargos.map((item) => (
                        <option key={item.id} value={item.id}>
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <PersonIcon
                                className="w-4 h-4 text-blue-700"
                                fontSize="small"
                                sx={{
                                  fontSize: 16,
                                }}
                              />
                              {item.nome}
                            </div>
                            <span className="text-xs text-gray-500 ml-6">
                              {item.nivel}
                            </span>
                          </div>
                        </option>
                      ))}
                    </select>
                  )}
                />
                {errors.cargoId && (
                  <p className="text-red-700">{errors.cargoId.message}</p>
                )}
              </div> */}
            </>
          )}

          {/* Data */}
          <div className="space-y-2">
            <label
              className="text-sm leading-none font-medium "
              htmlFor={isDesalocar ? "dataFim" : "dataInicio"}
            >
              {isDesalocar
                ? "Data de Término do Vínculo *"
                : "Data de Início do Vínculo *"}
            </label>
            <input
              type="date"
              id={isDesalocar ? "dataFim" : "dataInicio"}
              className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
              {...register(isDesalocar ? "dataFim" : "dataInicio", {
                required: "Data é obrigatória",
              })}
            />
            {(errors?.dataInicio || errors?.dataFim) && (
              <p className="text-sm text-red-700">
                {errors.dataInicio?.message || errors.dataFim?.message}
              </p>
            )}
          </div>

          {/* Observações ou Motivo */}

          <div className="space-y-2">
            <label
              className="text-sm leading-none font-medium"
              htmlFor={isDesalocar ? "motivoRemocao" : "obersevacoes"}
              // id={isDesalocar ? "motivoRemocao" : "obersevacoes"}
            >
              {isDesalocar ? "Motivo da Remoção" : "Observações"}
            </label>
            <textarea
              id={isDesalocar ? "motivoRemocao" : "obersevacoes"}
              rows={2}
              className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out resize-none"
              placeholder={
                isDesalocar
                  ? "Ex: Transferência de departamento, promoção, desligamento, etc..."
                  : "Informações adicionais sobre o vínculo..."
              }
              {...register(isDesalocar ? "motivoRemocao" : "observacoes")}
            />
          </div>

          {/* Botões */}
          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                reset();
                onClose();
              }}
              disabled={isSubmitting}
              className="w-full cursor-pointer rounded-lg border border-gray-200 px-4 py-1.5 text-sm font-semibold text-gray-700 hover:bg-zinc-200"
            >
              Cancelar
            </button>

            {mode === "remover" ? (
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer rounded-lg bg-[#D4183D] px-2 py-1.5 text-sm font-semibold text-white hover:bg-[#D4183D]/90"
              >
                {isSubmitting ? "Removendo..." : "Remover Vínculo"}
              </button>
            ) : (
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer rounded-lg bg-black px-2 py-1.5 text-sm font-semibold text-white hover:bg-zinc-400 hover:text-black"
              >
                {isSubmitting ? "Salvando..." : "Salvar"}
              </button>
            )}
          </div>
        </form>
      </DialogContent>
    </BootstrapDialog>
  );
}
