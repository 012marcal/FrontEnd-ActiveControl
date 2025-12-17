import type { ColumnDef } from "@tanstack/react-table";
import { formattedCurrency, formattedDate } from "../../../utils/format";
import { Button, Chip } from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import { useState } from "react";

import { type SnackbarCloseReason } from "@mui/material/Snackbar";
import TableDialogExcluir from "./dialog-excluir";

import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import ComputerIcon from "@mui/icons-material/Computer";
import { initialAtivos } from "../../../services/initialAtivos";
import type {
  AtribuicaoFormData,
  DesalocacaoFormData,
} from "../../../schemas/ativo";
import { useForm } from "react-hook-form";
import { departamentos, usuarios } from "../../../types/TypesUsersManagement";
import TableDialog from "./dialog";
import type { Ativo } from "../../../types";
import {
  useAtivoByIdQuery,
  useAtivoCategoriaByIdQuery,
  useAtivoUsuarioByIdQuery,
} from "../../../hooks/useAtivos";

// const Dialog = () => {
//   const [isAtribuicaoDialogOpen, setIsAtribuicaoDialogOpen] = useState(false);
//   const [isDesalocacaoDialogOpen, setIsDesalocacaoDialogOpen] = useState(false);

//   const handleClickOpen = () => {
//     setIsAtribuicaoDialogOpen(true);
//   };

//   const handleClose = () => {
//     setIsAtribuicaoDialogOpen(false);
//   };

//   const handleClick = () => {
//     setIsAtribuicaoDialogOpen(true);
//   };

//   const handleCloseSknackBar = (
//     event: React.SyntheticEvent | Event,
//     reason?: SnackbarCloseReason
//   ) => {
//     if (reason === "clickaway") {
//       return;
//     }

//     setIsAtribuicaoDialogOpen(false);
//   };

//   return {
//     isAtribuicaoDialogOpen,
//     setIsAtribuicaoDialogOpen,
//     isDesalocacaoDialogOpen,
//     handleClickOpen,
//     handleClose,
//     handleClick,
//     handleCloseSknackBar,
//   };
// };

export const getColumns = (
  handleOpenDialog: (
    ativo: Ativo,
    mode: "atribuir" | "editar" | "desalocar"
  ) => void
): ColumnDef<Ativo>[] => [
  {
    id: "id",
    accessorKey: "id",
    // accessorFn: (row) => row.id ?? "",
    // meta: { hidden: true },
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer  items-center text-left overflow-hidden hidden"
        >
          id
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
      const id = row.getValue("id") as Ativo["id"];

      // const { data: ativos, isPending, error } = useAtivoByIdQuery(id);

      return (
        <div className="hidden">
          <ComputerIcon
            className="w-4 h-4 text-gray-400"
            // fontSize="small"
            sx={{
              fontSize: 16,
            }}
          />
          <span className="font-mono text-sm">{id}</span>
        </div>
      );
    },
  },

  {
    accessorKey: "numPatrimonio",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-left overflow-hidden"
        >
          Código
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
      const codigo = row.getValue("numPatrimonio") as Ativo["numPatrimonio"];

      return (
        <div className="flex items-center gap-2 ">
          <ComputerIcon
            className="w-4 h-4 text-gray-400"
            // fontSize="small"
            sx={{
              fontSize: 16,
            }}
          />
          <span className="font-mono text-sm">{codigo}</span>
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
          Nome do Ativo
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
    id: "responsavel",
    accessorFn: (row) => row.responsavel?.nome ?? "",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-center"
        >
          Responsável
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
      const status = row.original.responsavel as
        | Ativo["responsavel"]
        | undefined;

      return (
        <div>
          {status ? (
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                {status?.tipo === "Usuario" ? (
                  <PersonIcon
                    className="w-4 h-4 text-blue-700"
                    fontSize="small"
                  />
                ) : (
                  <CorporateFareIcon
                    className="w-2 h-2 text-purple-700"
                    fontSize="small"
                  />
                )}

                <div>
                  <div className="text-sm">{status?.nome}</div>
                  <div className="text-xs text-gray-500">
                    {status?.tipo === "Usuario" ? "Usuário" : "Departamento"}
                  </div>
                </div>
              </div>
              {/* <div className="flex items-center ml-1 gap-2 text-xs text-gray-500">
                <CalendarTodayIcon
                  className="w-4 h-4"
                  sx={{
                    fontSize: 12,
                  }}
                />
                <span>Desde {formattedDate(status?.dataInicial)}</span>
              </div> */}
            </div>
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
        1: { label: "Disponível", color: "success" },
        2: { label: "Em Uso", color: "primary" },
        3: { label: "Manutenção", color: "warning" },
      };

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

  {
    accessorKey: "acoes",
    header: () => <div className="text-right">Ações</div>,
    cell: ({ row }) => {
      const ativo = row.original;
      return (
        // <div className="flex justify-end gap-2">
        //   <button
        //     onClick={() =>
        //       handleOpenDialog(ativo, ativo.responsavel ? "editar" : "atribuir")
        //     }
        //     className="cursor-pointer flex items-center gap-1 overflow-hidden border border-gray-200 hover:bg-slate-200 hover:border-gray-300 rounded-md px-4 py-1 text-sm"
        //   >
        //     <EditSquareIcon
        //       className="h-4 w-4 mr-1 "
        //       sx={{
        //         fontSize: 18,
        //       }}
        //     />
        //     {ativo.responsavel ? "Editar" : "Atribuir"}
        //   </button>
        //   {ativo.responsavel && (
        //     <button
        //       onClick={() => handleOpenDialog(ativo, "desalocar")}
        //       className="cursor-pointer text-red-700 hover:text-red-900 hover:bg-red-50 overflow-hidden rounded-md px-4 py-1 text-sm font-bold"
        //     >
        //       Desalocar
        //     </button>
        //   )}
        // </div>

        <div className="flex justify-end gap-2">
          {!ativo.responsavel && (
            <button
              onClick={() => handleOpenDialog(ativo, "atribuir")}
              className="cursor-pointer flex items-center gap-1 overflow-hidden border border-gray-200 hover:bg-slate-200 hover:border-gray-300 rounded-md px-4 py-1 text-sm"
            >
              <EditSquareIcon className="h-4 w-4 mr-1" sx={{ fontSize: 18 }} />
              Atribuir
            </button>
          )}

          {ativo.responsavel && (
            <button
              onClick={() => handleOpenDialog(ativo, "desalocar")}
              className="cursor-pointer text-red-700 hover:text-red-900 hover:bg-red-50 overflow-hidden rounded-md px-4 py-1 text-sm font-bold"
            >
              Desalocar
            </button>
          )}
        </div>
      );
    },
  },
];
