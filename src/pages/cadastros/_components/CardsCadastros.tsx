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

import { Cards } from "../../../components/Cards";
import { useState } from "react";
import EmpresaForm from "./empresaForm";
import DepartamentoForm from "./departamentoForm";
import UsuarioForm from "./usuarioForm";
import CargoForm from "./cargoForm";
import AtivoForm from "./ativoForm";
import ModeloAtivoForm from "./modeloAtivoForm";
import CategoriaAtivoForm from "./categoriaAtivoForm";
import NotificationApi from "../../../components/notificationApi";
import { useFormDialog } from "../../../hooks/useFormDialog";
import { DialogForm } from "../../../components/DialogForm";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  "& .MuiDialogActions-root": {
    padding: theme.spacing(1),
  },
}));

const cadastros = [
  {
    id: "empresa",
    icon: (
      <CorporateFareIcon
        className="text-gray-700 group-hover:text-white transition-colors duration-300"
        fontSize="medium"
        sx={{ fontSize: 48 }}
      />
    ),
    title: "Empresa",
    label: "Salvar Empresa",
  },

  {
    id: "departamento",
    icon: (
      <WorkIcon
        className="text-gray-700 group-hover:text-white transition-colors duration-300"
        fontSize="medium"
        sx={{ fontSize: 48 }}
      />
    ),
    title: "Departamento",
    label: "Salvar Departamento",
  },

  {
    id: "usuario",
    icon: (
      <PeopleIcon
        className="text-gray-700 group-hover:text-white transition-colors duration-300"
        fontSize="medium"
        sx={{ fontSize: 48 }}
      />
    ),
    title: "Usuário",
    label: "Salvar Usuário",
  },

  {
    id: "cargo",
    icon: (
      <CorporateFareIcon
        className="text-gray-700 group-hover:text-white transition-colors duration-300"
        fontSize="medium"
        sx={{ fontSize: 48 }}
      />
    ),
    title: "Cargo",
    label: "Salvar Cargo",
  },

  {
    id: "ativo",
    icon: (
      <ComputerIcon
        className="text-gray-700 group-hover:text-white transition-colors duration-300"
        fontSize="medium"
        sx={{ fontSize: 48 }}
      />
    ),
    title: "Ativo",
    label: "Salvar Ativo",
  },

  {
    id: "modeloAtivo",
    icon: (
      <ArticleIcon
        className="text-gray-700 group-hover:text-white transition-colors duration-300"
        fontSize="medium"
        sx={{ fontSize: 48 }}
      />
    ),
    title: "Modelo Ativo",
    label: "Salvar Modelo",
  },

  {
    id: "categoriaAtivo",
    icon: (
      <FolderIcon
        className="text-gray-700 group-hover:text-white transition-colors duration-300"
        fontSize="medium"
        sx={{ fontSize: 48 }}
      />
    ),
    title: "Categoria Ativo",
    label: "Salvar Categoria",
  },

  {
    id: "configuracoes",
    icon: (
      <SettingsIcon
        className="text-gray-700 group-hover:text-white transition-colors duration-300"
        fontSize="medium"
        sx={{ fontSize: 48 }}
      />
    ),
    title: "Configurações",
    label: "Salvar Configurações",
  },
];

export function CardsCadastros() {
  const [selectCadastro, setSelectCadastro] = useState<string | null>(null);

  const {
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
  } = useFormDialog();

  // const [resetForm, setResetForm] = useState<(() => void) | null>(null);
  // const [openDialog, setOpenDialog] = useState(false);
  // const [isLoading, setIsLoading] = useState(false);

  // const [snack, setSnack] = useState({
  //   open: false,
  //   message: "",
  //   severity: "success" as "success" | "error",
  // });

  // const notify = (message: string, severity: "success" | "error") => {
  //   setSnack({ open: true, message, severity });
  // };

  // const handleOpenDialog = (id: string) => {
  //   setSelectCadastro(id);
  //   setOpenDialog(true);
  // };

  // const handleCloseDialog = () => {
  //   setOpenDialog(false);
  //   setIsLoading(false);
  // };

  const cadastro = cadastros.find((c) => c.id === selectCadastro);
  const label = cadastro?.label ?? "Salvar";
  const title = cadastro ? `Cadastro de ${cadastro.title}` : "Cadastro";

  const renderForm = () => {
    const props = {
      notify,
      onSuccessClose: handleCloseDialog,
      setIsLoading,
      setResetForm,
    };

    switch (selectCadastro) {
      case "empresa":
        return <EmpresaForm {...props} />;
      case "departamento":
        return <DepartamentoForm {...props} />;
      case "usuario":
        return <UsuarioForm {...props} />;
      case "cargo":
        return <CargoForm {...props} />;
      case "ativo":
        return <AtivoForm {...props} />;
      case "modeloAtivo":
        return <ModeloAtivoForm {...props} />;
      case "categoriaAtivo":
        return <CategoriaAtivoForm {...props} />;
      default:
        return null;
    }
  };

  return (
    <div>
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-16 gap-y-12 justify-items-center">
          {cadastros.map((cadastro) => (
            <Cards
              key={cadastro.id}
              icon={cadastro.icon}
              title={cadastro.title}
              onClick={() => {
                setSelectCadastro(cadastro.id);
                handleOpenDialog();
              }}
            />
          ))}
        </div>
      </div>

      <DialogForm
        open={openDialog}
        onClose={handleCloseDialog}
        isLoading={isLoading}
        resetForm={resetForm}
        // submitLabel={cadastro?.label}
        snack={snack}
        setSnack={setSnack}
        renderForm={renderForm}
        label={label}
        title={title}
      />

      {/* <BootstrapDialog
        onClose={handleCloseDialog}
        aria-labelledby="customized-dialog-title"
        open={openDialog}
      >
        <DialogTitle sx={{ m: 0, p: 2 }}>
          <div className="text-lg leading-none font-semibold">{title}</div>
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleCloseDialog}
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
        <DialogActions>
          <button
            type="button"
            onClick={() => resetForm?.()}
            className="w-full cursor-pointer rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-zinc-200"
            disabled={isLoading}
          >
            Limpar
          </button>

       

          <button
            type="submit"
            form="form-dialog"
            disabled={isLoading}
            className="w-full disabled:opacity-50 cursor-pointer rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-zinc-700"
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
      /> */}
    </div>
  );
}
