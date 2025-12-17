import type { ColumnDef } from "@tanstack/react-table";
import { formattedCurrency, formattedDate } from "../../../utils/format";
import { Button, Chip } from "@mui/material";

import { useState } from "react";

import { type SnackbarCloseReason } from "@mui/material/Snackbar";

import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
import PersonIcon from "@mui/icons-material/Person";
import PeopleIcon from "@mui/icons-material/People";
import WorkIcon from "@mui/icons-material/Work";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import EditSquareIcon from "@mui/icons-material/EditSquare";
import ComputerIcon from "@mui/icons-material/Computer";
import type { Usuario } from "../../../types/TypesUsersManagement";
import Avatar from "@mui/material/Avatar";

import EmailIcon from "@mui/icons-material/Email";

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

export const getColumns = (
  handleOpenDialog: (
    usuario: Usuario,
    mode: "vincular" | "editar" | "remover"
  ) => void
): ColumnDef<Usuario>[] => [
  // {
  //   accessorKey: "codigo",
  //   header: ({ column }) => {
  //     return (
  //       <button
  //         onClick={() => column.toggleSorting()}
  //         className="w-full justify-start cursor-pointer inline-flex items-center text-left overflow-hidden"
  //       >
  //         Código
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

  //   cell: ({ row }: any) => {
  //     const codigo = row.getValue("codigo") as Ativo["codigo"];

  //     return (
  //       <div className="flex items-center gap-2 ">
  //         <ComputerIcon
  //           className="w-4 h-4 text-gray-400"
  //           // fontSize="small"
  //           sx={{
  //             fontSize: 16,
  //           }}
  //         />
  //         <span className="font-mono text-sm">{codigo}</span>
  //       </div>
  //     );
  //   },
  // },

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
      const id = row.getValue("id") as Usuario["id"];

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
    accessorKey: "nomeCompleto",
    // header: "Nome do Ativo",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-left"
        >
          Nome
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
      const nome = row.getValue("nomeCompleto") as Usuario["nomeCompleto"];

      return (
        <div className="flex items-center gap-3 ">
          <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center">
            <PersonIcon
              className="w-4 h-4 text-gray-400"
              // fontSize="small"
              sx={{
                fontSize: 20,
              }}
            />
          </div>

          <span className="font-mono text-sm">{nome}</span>
        </div>
      );
    },
  },
  {
    accessorKey: "email",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-center"
        >
          Email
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
      const email = row.getValue("email") as Usuario["email"];

      return (
        <div className="flex items-center gap-2 text-sm">
          <EmailIcon
            className="w-4 h-4 text-gray-400"
            // fontSize="small"
            sx={{
              fontSize: 16,
            }}
          />
          <span className="text-gray-500">{email}</span>
        </div>
      );
    },
  },

  {
    id: "departamento",
    accessorFn: (row) => row.vinculo?.departamentoNome ?? "",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-center"
        >
          Departamento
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
      const status = row.original.vinculo as Usuario["vinculo"] | undefined;

      return (
        <div>
          {status ? (
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <PersonIcon
                  className="w-4 h-4 text-purple-700"
                  fontSize="small"
                />
                <span className="text-sm">{status?.departamentoNome}</span>
              </div>
              <div className="flex items-center ml-1 gap-2 text-xs text-gray-500">
                <CalendarTodayIcon
                  className="w-4 h-4"
                  // fontSize="small"
                  sx={{
                    fontSize: 12,
                  }}
                />
                <span>Desde {formattedDate(status?.dataInicio)}</span>
              </div>
            </div>
          ) : (
            <span className="text-gray-400 text-sm">Não vinculado</span>
          )}
        </div>
      );
    },
  },

  {
    id: "cargo",
    accessorFn: (row) => row.vinculo?.cargoNome ?? "",
    header: ({ column }) => {
      return (
        <button
          onClick={() => column.toggleSorting()}
          className="w-full justify-start cursor-pointer inline-flex items-center text-center"
        >
          Cargo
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
      const status = row.original.vinculo as Usuario["vinculo"] | undefined;

      return (
        <div>
          {status ? (
            <div className="flex items-center gap-2">
              <WorkIcon
                className="w-4 h-4 text-blue-700"
                fontSize="small"
                // sx={{ fontSize: 48 }}
              />
              <div className="text-sm">{status?.cargoNome}</div>
            </div>
          ) : (
            <span className="text-gray-400 text-sm">Não vinculado</span>
          )}
        </div>
      );
    },
  },

  {
    accessorKey: "status",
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
      const status = row.getValue("status") as Usuario["status"];

      const configStatus: any = {
        ativo: { label: "Ativo", color: "success" },
        inativo: { label: "Inativo", color: "default" },
      } as const;

      const config = configStatus[status] || {
        label: status,
        color: "default",
      };

      return (
        <div>
          {status ? (
            <Chip
              label={config.label}
              color={config.color}
              variant="outlined"
              size="small"
              className="font-bold"
            />
          ) : (
            <span className="text-gray-400 text-sm">Não vinculado</span>
          )}
        </div>
      );
    },
  },

  // {
  //   accessorKey: "acoes",
  //   header: () => <div className="text-right">Ações</div>,
  //   cell: ({ row }) => {
  //     const ativo = row.original;
  //     return (
  //       <div className="flex justify-end gap-2">
  //         <button
  //           onClick={() =>
  //             handleOpenDialog(ativo, ativo.vinculo ? "editar" : "vincular")
  //           }
  //           className="cursor-pointer flex items-center gap-1 overflow-hidden border border-gray-200 hover:bg-slate-200 hover:border-gray-300 rounded-md px-4 py-1 text-sm"
  //         >
  //           <EditSquareIcon
  //             className="h-4 w-4 mr-1 "
  //             sx={{
  //               fontSize: 18,
  //             }}
  //           />
  //           {ativo.vinculo ? "Editar" : "Vincular"}
  //         </button>
  //         {ativo.vinculo && (
  //           <button
  //             onClick={() => handleOpenDialog(ativo, "remover")}
  //             className="cursor-pointer text-red-700 hover:text-red-900 hover:bg-red-50 overflow-hidden rounded-md px-4 py-1 text-sm font-bold"
  //           >
  //             Remover
  //           </button>
  //         )}
  //       </div>
  //     );
  //   },
  // },
];
