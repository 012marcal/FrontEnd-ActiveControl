import { useForm } from "react-hook-form";
import { formatCNPJ, formatTelefone, UFs } from "../../../utils/format";
import { useState } from "react";

import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import ComputerIcon from "@mui/icons-material/Computer";

import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

import Divider from "@mui/material/Divider";

import type { AtribuicaoFormData } from "../../../schemas/ativo";
import type { Ativo } from "../../../types/TypesAssetsManagement";

type PropsForm = {
  onSubmitData: (data: AtribuicaoFormData) => Promise<void> | void;
};

export function AtribuicaoForm({
  open,
  onClose,
  onSubmit,
  usuarios,
  departamentos,
  ativo,
}: any) {
  const form = useForm({
    // resolver: zodResolver(AtribuicaoSchema),
    defaultValues: {
      tipoResponsavel: ativo?.responsavel?.tipo ?? "usuario",
      responsavelId: ativo?.responsavel?.id ?? "",
      dataInicial:
        ativo?.responsavel?.dataInicial ??
        new Date().toISOString().split("T")[0],
      observacoes: "",
    },
  });

  const tipo = form.watch("tipoResponsavel");

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>
        {ativo?.responsavel ? "Editar responsável" : "Atribuir responsável"}
      </DialogTitle>

      <DialogContent dividers>
        <TextField
          select
          fullWidth
          label="Tipo de Responsável"
          margin="normal"
          {...form.register("tipoResponsavel")}
        >
          <MenuItem value="usuario">Usuário</MenuItem>
          <MenuItem value="departamento">Departamento</MenuItem>
        </TextField>

        <TextField
          select
          fullWidth
          label={tipo === "usuario" ? "Usuário" : "Departamento"}
          margin="normal"
          {...form.register("responsavelId")}
        >
          {(tipo === "usuario" ? usuarios : departamentos).map((r: any) => (
            <MenuItem key={r.id} value={r.id}>
              {r.nome}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          fullWidth
          type="date"
          label="Data Inicial"
          margin="normal"
          {...form.register("dataInicial")}
        />

        <TextField
          fullWidth
          multiline
          rows={2}
          label="Observações"
          margin="normal"
          {...form.register("observacoes")}
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancelar</Button>
        <Button variant="contained" onClick={form.handleSubmit(onSubmit)}>
          Salvar
        </Button>
      </DialogActions>
    </Dialog>
  );
}
