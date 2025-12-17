import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";

import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import DialogTitle from "@mui/material/DialogTitle";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Divider from "@mui/material/Divider";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { getApiErrorMessage } from "../../../utils/error";
import { useDeleteAtivo } from "../../../hooks/useAtivos";
import { useState } from "react";
import type { Ativo } from "../../../types";

import DeleteIcon from "@mui/icons-material/Delete";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import ComputerIcon from "@mui/icons-material/Computer";

import { styled } from "@mui/material/styles";
import InfoAtivo from "../../ativos/_components/table/TableDialog/infoAtivo";
import NotificationApi from "../../../components/notificationApi";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  // "& .MuiDialogActions-root": {
  //   padding: theme.spacing(1),
  // },
}));

interface DeleteDialogProps {
  open: boolean;
  ativo: Ativo | null;
  onClose: () => void;
  onSuccess: () => void; // usado para snackbar
}

export function DialogExcluir({
  open,
  ativo,
  onClose,
  onSuccess,
}: DeleteDialogProps) {
  const [isLoading, setIsLoading] = useState(false);

  const deletarAtivo = useDeleteAtivo();

  if (!ativo) return null;

  const handleSubmit = async () => {
    setIsLoading(true);

    try {
      await deletarAtivo.mutateAsync(ativo.id);

      onSuccess(); // chama o snackbar
      onClose(); // fecha o dialog
    } catch (error: any) {
      onSuccess(); // você pode substituir por um onError depois
      console.error(
        getApiErrorMessage(error, "Não foi possível remover o ativo.")
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <BootstrapDialog
      open={open}
      onClose={onClose}
      aria-labelledby="customized-dialog-title"
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle sx={{ m: 0, p: 2 }}>
        <div className="text-lg leading-none font-semibold">Remover Ativo</div>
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
      <DialogContent dividers>{<InfoAtivo ativo={ativo} />}</DialogContent>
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
          onClick={onClose}
          className="w-full cursor-pointer disabled:cursor-not-allowed rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-zinc-200"
          disabled={isLoading}
        >
          Cancelar
        </button>

        <button
          type="submit"
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer rounded-md bg-[#D4183D] px-4 py-2 text-sm font-medium text-white hover:bg-[#D4183D]/90"
        >
          {isLoading ? "Removendo.." : "Confirmar"}
        </button>
      </DialogActions>
    </BootstrapDialog>
  );
}
