import { useState } from "react";
import type { Ativo, Mode } from "../types";

// type Mode =
//   | "atribuir"
//   | "editar"
//   | "desalocar"
//   | "deletar"
//   | "remover"
//   | "vincular";

export function useFormDialog() {
  const [openDialog, setOpenDialog] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [resetForm, setResetForm] = useState<(() => void) | null>(null);
  const [selectedAtivo, setSelectedAtivo] = useState<Ativo | null>(null);
  const [dialogMode, setDialogMode] = useState<Mode | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  // const [isSubmitting, setIsSubmitting] = useState(false);

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "info" | "warning",
  });

  const notify = (
    message: string,
    severity: "success" | "error" | "info" | "warning"
  ) => {
    setSnack({ open: true, message, severity });
  };

  const handleOpenDialog = () => setOpenDialog(true);
  const handleCloseDialog = () => {
    setOpenDialog(false);
    setIsLoading(false);
  };

  const handleOpenDialogAtivos = (ativo: Ativo, mode: Mode) => {
    setSelectedAtivo(ativo);
    setDialogMode(mode);
    setIsDialogOpen(true);
  };

  const handleCloseDialogAtivos = () => {
    setIsDialogOpen(false);
    setDialogMode(null);
    setSelectedAtivo(null);
  };

  return {
    openDialog,
    handleOpenDialog,
    handleCloseDialog,
    isLoading,
    setIsLoading,
    resetForm,
    setResetForm,
    snack,
    setSnack,
    notify,
    selectedAtivo,
    dialogMode,
    isDialogOpen,
    handleOpenDialogAtivos,
    handleCloseDialogAtivos,
  };
}
