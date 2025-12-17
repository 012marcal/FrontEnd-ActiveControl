import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import PeopleIcon from "@mui/icons-material/People";
import ComputerIcon from "@mui/icons-material/Computer";
import WorkIcon from "@mui/icons-material/Work";
import FolderIcon from "@mui/icons-material/Folder";
import SettingsIcon from "@mui/icons-material/Settings";
import ArticleIcon from "@mui/icons-material/Article";
import DialogTitle from "@mui/material/DialogTitle";
import DialogActions from "@mui/material/DialogActions";
import Dialog from "@mui/material/Dialog";

import { styled } from "@mui/material/styles";

import DialogContent from "@mui/material/DialogContent";

import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

import { useState } from "react";
import NotificationApi from "./notificationApi";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

type DialogFormProps = {
  title?: string;
  label?: string;
  open: boolean;
  onClose: () => void;
  isLoading: boolean;
  resetForm: (() => void) | null;
  // submitLabel?: string;
  renderForm: any;
  snack: {
    open: boolean;
    message: string;
    severity: "success" | "error" | "info" | "warning";
  };
  setSnack: (value: any) => void;
};

export function DialogForm({
  open,
  onClose,
  isLoading,
  resetForm,
  // submitLabel = "Salvar",
  renderForm,
  snack,
  setSnack,
  title,
  label = "Salvar",
}: DialogFormProps) {
  return (
    <div>
      <BootstrapDialog
        open={open}
        onClose={onClose}
        aria-labelledby="customized-dialog-title"
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle sx={{ m: 0, p: 2 }}>
          <div className="text-lg leading-none font-semibold">{title}</div>
        </DialogTitle>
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
        <DialogContent dividers>{renderForm()}</DialogContent>
        <DialogActions
          // sx={{
          //   display: "flex",
          //   alignItems: "center",
          //   justifyContent: "space-between",
          //   gap: 3,
          //   mt: 5,
          //   pt: 4,
          // }}
          className="flex flex-col sm:flex-row sm:justify-around items-center gap-3 mt-2"
        >
          <button
            type="button"
            onClick={() => resetForm?.()}
            className="w-full cursor-pointer disabled:cursor-not-allowed rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-zinc-200"
            disabled={isLoading}
          >
            Limpar
          </button>

          {/* <button
          type="button"
          onClick={() => onSuccess()}
          disabled={createEmpresa.isPending}
          className="w-full cursor-pointer rounded-lg border border-gray-300 px-4 py-1.5 text-sm font-semibold text-gray-700 hover:bg-zinc-200"
        >
          Cancelar
        </button> */}

          <button
            type="submit"
            form="form-dialog"
            disabled={isLoading}
            className="w-full disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
          >
            {isLoading ? "Salvando..." : label}
          </button>
        </DialogActions>
      </BootstrapDialog>

      <NotificationApi
        message={snack.message}
        open={snack.open}
        setOpen={(value: any) => setSnack({ ...snack, open: value })}
        severity={snack.severity}
      />
    </div>
  );
}
