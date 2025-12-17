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
import type { Ativo } from "../../../types";
import { useUsuariosQuery } from "../../../hooks/useUsuarios";
import { useDepartamentosQuery } from "../../../hooks/useDepartamentos";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
    width: "520px",
  },
  // "& .MuiDialogActions-root": {
  //   padding: theme.spacing(1),
  // },
}));

type Mode =
  | "criar"
  | "editar"
  | "remover"
  | "desalocar"
  | "atribuir"
  | "deletar";

type AtribForm = {
  tipoResponsavel: "usuario" | "departamento";
  responsavelId: string;
  dataInicio: string;
  observacoes?: string;
};

type DesalocaForm = {
  dataFinal: string;
  motivo?: string;
};

export default function TableDialog({
  open,
  onClose,
  ativo,
  mode,
}: {
  open: boolean;
  onClose: () => void;
  ativo: Ativo | null;
  mode: Mode;
}) {
  const { data: usuarios = [] } = useUsuariosQuery();
  const { data: departamentos = [] } = useDepartamentosQuery();

  // const { atribUsuario, atribDept } = useAtribuir();
  // const desalocar = useDesalocar();
  // const updateAtivo = useUpdateAtivo();

  const {
    control,
    handleSubmit,
    reset,
    watch,
    register,
    formState: { errors },
  } = useForm<AtribForm>({
    defaultValues: {
      tipoResponsavel: "usuario",
      responsavelId: "",
      dataInicio: new Date().toISOString().split("T")[0],
      observacoes: "",
    },
  });

  const {
    control: ctrlDes,
    handleSubmit: handleDesSubmit,
    reset: resetDes,
  } = useForm<DesalocaForm>({
    defaultValues: {
      dataFinal: new Date().toISOString().split("T")[0],
      motivo: "",
    },
  });

  useEffect(() => {
    if (ativo) {
      // tenta popular com dados do ativo caso existam (ex.: ativo.responsavel)
      const r = (ativo as any).responsavel;
      reset({
        tipoResponsavel: r?.tipo ?? "usuario",
        responsavelId: r?.id?.toString() ?? "",
        dataInicio: r?.dataInicial
          ? r.dataInicial.split("T")[0]
          : new Date().toISOString().split("T")[0],
        observacoes: "",
      });
      resetDes({
        dataFinal: new Date().toISOString().split("T")[0],
        motivo: "",
      });
    }
  }, [ativo, reset, resetDes]);

  const tipo = watch("tipoResponsavel");

  const onSubmitAtrib = async (data: AtribForm) => {
    if (!ativo) return;
    const ato = {
      ativoId: Number(ativo.id),
      dataInicio: new Date(data.dataInicio).toISOString(),
    };

    // try {
    //   if (data.tipoResponsavel === "usuario") {
    //     await atribUsuario.mutateAsync({
    //       ...ato,
    //       usuarioId: Number(data.responsavelId),
    //     });
    //   } else {
    //     await atribDept.mutateAsync({
    //       ...ato,
    //       departamentoId: Number(data.responsavelId),
    //     });
    //   }
    //   // atualiza status do ativo para 'em-uso' (2)
    //   await updateAtivo.mutateAsync({
    //     id: Number(ativo.id),
    //     data: { statusAtivo: 2 },
    //   });
    //   onClose();
    // } catch (err) {
    //   console.error(err);
    // }
  };

  // const onSubmitDes = async (data: DesalocaForm) => {
  //   if (!ativo) return;
  //   try {
  //     // apenas marca ativo como disponível; caso precise encerrar registro de AtivoUsuario/AtivoDepartamento
  //     // você deve chamar o endpoint que atualiza o registro de atribuição (não temos o id neste exemplo).
  //     await desalocar.mutateAsync({ id: Number(ativo.id) });
  //     onClose();
  //   } catch (err) {
  //     console.error(err);
  //   }
  // };

  return (
    <div>
      <BootstrapDialog
        open={open && (mode === "atribuir" || mode === "editar")}
        onClose={onClose}
      >
        <DialogTitle sx={{ m: 0, p: 2 }}>
          <div className="text-lg leading-none font-semibold">
            {mode === "editar" ? "Editar Atribuição" : "Atribuir Ativo"}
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

          <div className="mb-5 p-3 bg-gray-50 rounded-lg">
            <div className="text-sm text-gray-700 mb-1">Ativo</div>
            <div className="flex items-center gap-2">
              <ComputerIcon
                className="w-4 h-4 text-gray-500"
                sx={{ fontSize: 16 }}
              />
              <span className="font-mono text-sm">{ativo?.numPatrimonio}</span>
              <span className="text-sm">- {ativo?.ativoNome}</span>
            </div>
          </div>

          <form
            id="atribuicao-form"
            onSubmit={handleSubmit(onSubmitAtrib)}
            className="space-y-4"
          >
            <div className="space-y-3">
              <label
                className="text-sm leading-none font-medium "
                // htmlFor={
                //   tipoResponsavel === "usuario" ? "usuario" : "departamento"
                // }
                htmlFor="tipoResponsavel"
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
                <p className="text-red-700">{errors.tipoResponsavel.message}</p>
              )}
            </div>

            {/* Responsável */}

            {/* <SelectItem
              name="responsavelId"
              label={
                tipoResponsavel === "usuario" ? "Usuário *" : "Departamento *"
              }
              control={control}
              errors={errors}
              options={tipoResponsavel === "usuario" ? usuarios : departamentos}
              rules={{ required: "Selecione um responsável" }}
              getOptionLabel={(opt: any) => opt.nome}
              getOptionValue={(opt: any) => opt.id}
            />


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
            </div> */}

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

            {/* <div className="space-y-2">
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
            </div> */}
          </form>
        </DialogContent>
      </BootstrapDialog>

      {/* <BootstrapDialog
        open={open && (mode === "atribuir" || mode === "editar")}
        onClose={onClose}
      >
        <DialogTitle sx={{ m: 0, p: 2 }}>
          <div className="text-lg leading-none font-semibold">
            {mode === "editar" ? "Editar Atribuição" : "Atribuir Ativo"}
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
              <div className="text-sm text-gray-500 mb-2">
                Responsável Atual
              </div>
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

                <SelectItem
                  name="responsavelId"
                  label={
                    tipoResponsavel === "usuario"
                      ? "Usuário *"
                      : "Departamento *"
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
              </>
            )}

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
      </BootstrapDialog> */}
    </div>
  );
}
