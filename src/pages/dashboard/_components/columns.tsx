import type { ColumnDef } from "@tanstack/react-table";
import { formattedCurrency } from "../../../utils/format";
import { Chip } from "@mui/material";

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

import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import DialogActions from "@mui/material/DialogActions";
import { useState } from "react";

import { type SnackbarCloseReason } from "@mui/material/Snackbar";
import type { Ativo } from "../../../types";

import { styled } from "@mui/material/styles";
import InfoAtivo from "../../ativos/_components/table/TableDialog/infoAtivo";
import NotificationApi from "../../../components/notificationApi";
import { getApiErrorMessage } from "../../../utils/error";
import { useDeleteAtivo } from "../../../hooks/useAtivos";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
  },
  // "& .MuiDialogActions-root": {
  //   padding: theme.spacing(1),
  // },
}));

export type DashboardTable = {
  id: string | number;
  ativoNome: string;
  dataAquisicao: string | number;
  manutencao: string | Date | null;
  valorAquisicao: string | number;
  categoriaAtivoId: string;
  statusAtivo: "Bom" | "Danificado" | "Manutenção";
};

// const Dialog = () => {
//   const [open, setOpen] = useState(false);

//   const handleClickOpen = () => {
//     setOpen(true);
//   };

//   const handleClose = () => {
//     setOpen(false);
//   };

//   const handleClick = () => {
//     setOpen(true);
//   };

//   const handleCloseSknackBar = (
//     event: React.SyntheticEvent | Event,
//     reason?: SnackbarCloseReason
//   ) => {
//     if (reason === "clickaway") {
//       return;
//     }

//     setOpen(false);
//   };

//   return {
//     open,
//     setOpen,
//     handleClickOpen,
//     handleClose,
//     handleClick,
//     handleCloseSknackBar,
//   };
// };

export const columns = ({ onDeleteClick, notify }: any): ColumnDef<Ativo>[] => [
  {
    id: "id",
    accessorKey: "id",
    // accessorFn: (row) => row.id ?? "",
    // meta: { hidden: true },
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer items-center text-left"
        >
          ID
          {column.getIsSorted() === "asc" && (
            <ArrowDropUpIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === "desc" && (
            <ArrowDropDownIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === false && null}
        </button>
      );
    },

    cell: ({ row }: any) => {
      const id = row.getValue("id") as DashboardTable["id"];

      return (
        <div>
          <span className="font-mono text-sm">{id}</span>
        </div>
      );
    },
  },

  {
    accessorKey: "ativoNome",
    // header: "Nome do Ativo",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-left"
        >
          Ativo
          {column.getIsSorted() === "asc" && (
            <ArrowDropUpIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === "desc" && (
            <ArrowDropDownIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === false && null}
        </button>
      );
    },
  },

  {
    accessorKey: "dataAquisicao",
    // header: "Nome do Ativo",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-left"
        >
          Ano de Aquisição
          {column.getIsSorted() === "asc" && (
            <ArrowDropUpIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === "desc" && (
            <ArrowDropDownIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === false && null}
        </button>
      );
    },
    cell: ({ row }) => {
      const data = row.getValue("dataAquisicao") as Ativo["dataAquisicao"];

      if (!data) return "";

      const year = new Date(data).getFullYear();

      return year;
    },
  },

  // {
  //   accessorKey: "manutencao",
  //   // header: "Nome do Ativo",
  //   header: ({ column }) => {
  //     return (
  //       <button
  //         onClick={() => column.toggleSorting()}
  //         className="w-full justify-start cursor-pointer inline-flex items-center text-left"
  //       >
  //         Manutenção
  //         {column.getIsSorted() === "asc" && (
  //           <ArrowDropUpIcon className="ml-2 h-4 w-4" />
  //         )}
  //         {column.getIsSorted() === "desc" && (
  //           <ArrowDropDownIcon className="ml-2 h-4 w-4" />
  //         )}
  //         {column.getIsSorted() === false && null}
  //       </button>
  //     );
  //   },
  // },

  {
    accessorKey: "valorAquisicao",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-left"
        >
          Preço Ativo
          {column.getIsSorted() === "asc" && (
            <ArrowDropUpIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === "desc" && (
            <ArrowDropDownIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === false && null}
        </button>
      );
    },
    cell: ({ row }) => {
      const valor = parseFloat(row.getValue("valorAquisicao"));

      return formattedCurrency(valor);
    },
  },

  {
    id: "categoria",
    accessorFn: (row) => row.categoria?.nomeCategoria ?? "",
    // accessorKey: "categoria",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-center"
        >
          Categoria
          {column.getIsSorted() === "asc" && (
            <ArrowDropUpIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === "desc" && (
            <ArrowDropDownIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === false && null}
        </button>
      );
    },
    cell: ({ row }: any) => {
      // const categoria = row.getValue("categoria");

      const categoria = row.original.categoria as
        | Ativo["categoria"]
        | undefined;

      // const {
      //   data: categorias = [],
      //   isLoading,
      //   error,
      // } = useAtivoCategoriaByIdQuery(categoria);

      // console.log(categorias);

      return (
        <div>
          {categoria?.nomeCategoria ? (
            <Chip
              label={categoria?.nomeCategoria}
              color="default"
              variant="outlined"
              size="small"
              className="text-xs"
              sx={{
                fontSize: "12px",
                fontWeight: "bold",
              }}
            />
          ) : (
            <span className="text-gray-400 text-sm">Não atribuído</span>
          )}
        </div>
      );
    },
  },

  {
    accessorKey: "statusAtivo",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-left"
        >
          Status
          {column.getIsSorted() === "asc" && (
            <ArrowDropUpIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === "desc" && (
            <ArrowDropDownIcon className="ml-2 h-4 w-4" />
          )}
          {column.getIsSorted() === false && null}
        </button>
      );
    },
    cell: ({ row }) => {
      const status = row.getValue("statusAtivo") as number;

      const configStatus: any = {
        1: { label: "Bom", color: "success" },
        2: { label: "Danificado", color: "error" },
        3: { label: "Manutenção", color: "warning" },
      } as const;

      const config = configStatus[status] || {
        label: status,
        color: "default",
      };

      return (
        <Chip
          label={config.label}
          color={config.color}
          variant="outlined"
          size="small"
          className="font-bold"
        />
      );
    },
  },

  // {
  //   accessorKey: "statusAtivo",
  //   header: ({ column }) => {
  //     return (
  //       <button
  //         onClick={() => column.toggleSorting()}
  //         className="w-full justify-start cursor-pointer inline-flex items-center text-left"
  //       >
  //         Status
  //         {column.getIsSorted() === "asc" && (
  //           <ArrowDropUpIcon className="ml-2 h-4 w-4" />
  //         )}
  //         {column.getIsSorted() === "desc" && (
  //           <ArrowDropDownIcon className="ml-2 h-4 w-4" />
  //         )}
  //         {column.getIsSorted() === false && null}
  //       </button>
  //     );
  //   },

  //   cell: ({ row }) => {
  //     const status = row.getValue("statusAtivo") as number;

  //     const configStatus: any = {
  //       1: { label: "Disponível", color: "success" },
  //       2: { label: "Em Uso", color: "primary" },
  //       3: { label: "Manutenção", color: "warning" },
  //     };

  //     const config = configStatus[status] || {
  //       label: status,
  //       color: "default",
  //     };

  //     return (
  //       <Chip
  //         label={config.label}
  //         color={config.color}
  //         variant="outlined"
  //         size="small"
  //         className="font-bold"
  //       />
  //     );
  //   },
  // },

  {
    accessorKey: "acoes",
    header: () => <div className="text-right">Ações</div>,
    cell: ({ row }) => {
      const ativo = row.original;
      // const { open, handleClickOpen, handleClose } = Dialog();

      return (
        <div className="flex justify-end text-right gap-2">
          <button
            // onClick={() =>
            //   handleOpenDialog(ativo, ativo.responsavel ? "editar" : "atribuir")
            // }
            onClick={() => onDeleteClick(ativo)}
            className="cursor-pointer flex items-center gap-1 overflow-hidden hover:bg-slate-200 hover:border-gray-500 hover:border rounded-md text-sm"
          >
            <DeleteIcon
              className="h-4 w-4"
              sx={{
                fontSize: 22,
              }}
            />
          </button>

          {/* <div>
            <BootstrapDialog
              open={openDialog}
              onClose={handleCloseDialog}
              aria-labelledby="customized-dialog-title"
              fullWidth
              maxWidth="sm"
            >
              <DialogTitle sx={{ m: 0, p: 2 }}>
                <div className="text-lg leading-none font-semibold">
                  Remover Ativo
                </div>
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
              <DialogContent dividers>
                {<InfoAtivo ativo={ativo} />}
              </DialogContent>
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
                  onClick={() => handleCloseDialog()}
                  className="w-full cursor-pointer disabled:cursor-not-allowed rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-zinc-200"
                  disabled={isLoading}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  onClick={() => onSubmit()}
                  disabled={isLoading}
                  className="w-full disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer rounded-md bg-[#D4183D] px-4 py-2 text-sm font-medium text-white hover:bg-[#D4183D]/90"
                >
                  {isLoading ? "Removendo.." : "Confirmar"}
                </button>
              </DialogActions>
            </BootstrapDialog>

            <NotificationApi
              message={snack.message}
              open={snack.open}
              setOpen={(value: any) => setSnack({ ...snack, open: value })}
              severity={snack.severity}
            />
          </div> */}

          {/* {ativo.responsavel && (
            <button
              onClick={() => handleOpenDialog(ativo, "desalocar")}
              className="cursor-pointer text-red-700 hover:text-red-900 hover:bg-red-50 overflow-hidden rounded-md px-4 py-1 text-sm font-bold"
            >
              Desalocar
            </button>
          )} */}
        </div>
      );
    },
  },
];
