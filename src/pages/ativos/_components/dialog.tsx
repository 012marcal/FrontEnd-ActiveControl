import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";

import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

import { formattedDate } from "../../../utils/format";
import { RadioGroup } from "@mui/material";

import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";

import PersonIcon from "@mui/icons-material/Person";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ComputerIcon from "@mui/icons-material/Computer";

import { styled } from "@mui/material/styles";

import { departamentos, usuarios } from "../../../types/TypesUsersManagement";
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
  tipoResponsavel?: "usuario" | "departamento";
  responsavelId?: string;
  dataInicial?: string;
  observacoes?: string;

  dataFinal?: string;
  motivoDesalocacao?: string;
};

type Mode = "atribuir" | "editar" | "desalocar";

type PropsDialog = {
  mode: Mode;
  ativo: any;
  open: boolean;
  onClose: () => void;
  onSubmit: (data: AtribuicaoForm) => void;
  isSubmitting?: boolean;
};

export default function DialogTable({
  mode,
  ativo,
  open,
  onClose,
  onSubmit,
  isSubmitting,
}: PropsDialog) {
  const isDesalocar = mode === "desalocar";
  const today = new Date().toISOString().split("T")[0];

  const {
    control,
    handleSubmit,
    reset,
    register,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AtribuicaoForm>({
    defaultValues: isDesalocar
      ? { dataFinal: today, motivoDesalocacao: "" }
      : {
          tipoResponsavel: ativo?.responsavel?.tipo || "usuario",
          responsavelId: mode === "editar" ? ativo?.responsavel?.id || "" : "",
          dataInicial: ativo?.responsavel?.dataInicial || today,
          observacoes: "",
        },
  });

  const tipoResponsavel = watch("tipoResponsavel");

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];

    reset({
      tipoResponsavel: ativo?.responsavel?.tipo || "usuario",
      responsavelId: mode === "editar" ? ativo?.responsavel?.id || "" : "",
      dataInicial: ativo?.responsavel?.dataInicial || today,
      dataFinal: "",
      observacoes: "",
    });
  }, [ativo, mode, reset]);

  useEffect(() => {
    if (!isDesalocar && mode !== "editar") {
      setValue("responsavelId", "");
    }
  }, [tipoResponsavel]);

  return (
    <BootstrapDialog open={open} onClose={onClose}>
      <DialogTitle sx={{ m: 0, p: 2 }}>
        <div className="text-lg leading-none font-semibold">
          {isDesalocar
            ? "Desalocar Ativo"
            : mode === "editar"
            ? "Editar Responsável"
            : "Atribuir Responsável"}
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
          <div className="mb-5 p-3 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-700 mb-1">Ativo</div>
            <div className="flex items-center gap-2">
              <ComputerIcon
                className="w-4 h-4 text-gray-500"
                sx={{ fontSize: 16 }}
              />
              <span className="font-mono text-sm">{ativo.codigo}</span>
              <span className="text-sm">- {ativo.nome}</span>
            </div>
          </div>
        )}

        {mode === "desalocar" && (
          <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg mb-4">
            <div className="text-sm text-gray-500 mb-2">Responsável Atual</div>
            <div className="flex items-center gap-2 mb-2">
              {ativo.responsavel.tipo === "usuario" ? (
                <PersonIcon
                  className="w-4 h-4 text-blue-700"
                  fontSize="small"
                  sx={{
                    fontSize: 16,
                  }}
                />
              ) : (
                <CorporateFareIcon
                  className="w-4 h-4 text-purple-700"
                  sx={{
                    fontSize: 16,
                  }}
                />
              )}
              <div>
                <div className="text-sm">{ativo.responsavel.nome}</div>
                <div className="text-xs text-gray-500">
                  {ativo.responsavel.tipo === "usuario"
                    ? "Usuário"
                    : "Departamento"}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <CalendarTodayIcon
                className="w-4 h-4"
                sx={{
                  fontSize: 12,
                }}
              />
              <span>
                Atribuído em {formattedDate(ativo.responsavel.dataInicial)}
              </span>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {!isDesalocar && (
            <>
              {/* Tipo de Responsável */}
              <div className="space-y-3">
                <label
                  className="text-sm leading-none font-medium "
                  htmlFor={
                    tipoResponsavel === "usuario" ? "usuario" : "departamento"
                  }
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
                        value="usuario"
                        control={
                          <Radio
                            id="usuario"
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
                        value="departamento"
                        control={
                          <Radio
                            id="departamento"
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
                  <p className="text-red-700">
                    {errors.tipoResponsavel.message}
                  </p>
                )}
              </div>

              {/* Responsável */}

              <SelectItem
                name="responsavelId"
                label={
                  tipoResponsavel === "usuario" ? "Usuário *" : "Departamento *"
                }
                control={control}
                errors={errors}
                options={
                  tipoResponsavel === "usuario" ? usuarios : departamentos
                }
                rules={{ required: "Selecione um responsável" }}
                getOptionLabel={(opt: any) => opt.nome}
                getOptionValue={(opt: any) => opt.id}
              />

              {/* <div className="space-y-2">
                <label className="text-sm leading-none font-medium ">
                  {tipoResponsavel === "usuario" ? "Usuário" : "Departamento"} *
                </label>
                <Controller
                  name="responsavelId"
                  control={control}
                  rules={{ required: "Selecione um responsável" }}
                  render={({ field }) => (
                    <select
                      {...field}
                      className="w-full rounded-lg bg-gray-100 px-3 py-2 text-sm"
                    >
                      <option value="" disabled hidden>
                        {`Selecione ${
                          tipoResponsavel === "usuario"
                            ? "o usuário"
                            : "o departamento"
                        }`}
                      </option>
                      {(tipoResponsavel === "usuario"
                        ? usuarios
                        : departamentos
                      ).map((item) => (
                        <option key={item.id} value={item.id}>
                          {"cargo" in item
                            ? `${item.nome} - ${item.cargo}`
                            : item.nome}
                        </option>
                      ))}
                    </select>
                  )}
                />

                {errors.responsavelId && (
                  <p className="text-sm text-red-700">
                    {errors.responsavelId.message}
                  </p>
                )}
              </div> */}
            </>
          )}

          {/* Data */}
          <div className="space-y-2">
            <label
              className="text-sm leading-none font-medium "
              htmlFor={isDesalocar ? "dataFinal" : "dataInicial"}
            >
              {isDesalocar
                ? "Data Final da Atribuição *"
                : "Data Inicial da Atribuição *"}
            </label>
            <input
              type="date"
              id={isDesalocar ? "dataFinal" : "dataInicial"}
              className="w-full rounded-lg bg-gray-100 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
              {...register(isDesalocar ? "dataFinal" : "dataInicial", {
                required: "Data é obrigatória",
              })}
            />
            {(errors?.dataInicial || errors?.dataFinal) && (
              <p className="text-sm text-red-700">
                {errors.dataInicial?.message || errors.dataFinal?.message}
              </p>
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
              htmlFor={isDesalocar ? "motivoDesalocacao" : "observacoes"}
            >
              {isDesalocar ? "Motivo da Desalocação" : "Observações"}
            </label>
            <textarea
              id={isDesalocar ? "motivoDesalocacao" : "observacoes"}
              rows={2}
              className="w-full rounded-lg bg-gray-100 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out resize-none"
              placeholder={
                isDesalocar
                  ? "Ex: Transferência de setor, substituição, etc..."
                  : "Informações adicionais sobre a atribuição..."
              }
              {...register(isDesalocar ? "motivoDesalocacao" : "observacoes")}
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

            {mode === "desalocar" ? (
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full cursor-pointer rounded-lg bg-[#D4183D] px-2 py-1.5 text-sm font-semibold text-white hover:bg-[#D4183D]/90"
              >
                {isSubmitting ? "Salvando..." : "Desalocar"}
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
