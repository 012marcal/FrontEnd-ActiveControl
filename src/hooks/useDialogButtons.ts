import { useMemo } from "react";

type Mode =
  | "criar"
  | "editar"
  | "remover"
  | "desalocar"
  | "atribuir"
  | "deletar";



const BUTTON_CONFIG = {
  criar: {
    submit: "Salvar",
    loading: "Salvando..",
    secondary: "Limpar",
    color: "bg-black hover:bg-zinc-700 text-white",
    secondaryAction: "reset",
  },
  editar: {
    submit: "Salvar",
    loading: "Salvando..",
    secondary: "Cancelar",
    color: "bg-black hover:bg-zinc-700 text-white",
    secondaryAction: "close",
  },
  remover: {
    submit: "Remover Vínculo",
    loading: "Removendo..",
    secondary: "Cancelar",
    color: "bg-[#D4183D] hover:bg-[#D4183D]/90 text-white",
    secondaryAction: "close",
  },
  desalocar: {
    submit: "Desalocar",
    loading: "Desalocando..",
    secondary: "Cancelar",
    color: "bg-[#D4183D] hover:bg-[#D4183D]/90 text-white",
    secondaryAction: "close",
  },
  vincular: {
    submit: "Salvar",
    loading: "Salvando..",
    secondary: "Cancelar",
    color: "bg-black hover:bg-zinc-700 text-white",
    secondaryAction: "close",
  },
  atribuir: {
    submit: "Salvar",
    loading: "Salvando..",
    secondary: "Cancelar",
    color: "bg-black hover:bg-zinc-700 text-white",
    secondaryAction: "close",
  },
  deletar: {
    submit: "Confirmar",
    loading: "Removendo..",
    secondary: "Cancelar",
    color: "bg-[#D4183D] hover:bg-[#D4183D]/90 text-white",
    secondaryAction: "close",
  },
} as const;

export function useDialogButtons(mode: Mode, isLoading: boolean) {
  return useMemo(() => {
    const button = BUTTON_CONFIG[mode];

    return {
      submitLabel: isLoading ? button.loading : button.submit,
      submitColor: button.color,
      secondaryLabel: button.secondary,
      secondaryAction: button.secondaryAction,
    };
  }, [mode, isLoading]);
}
