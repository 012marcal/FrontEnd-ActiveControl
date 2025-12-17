// import { type SelectChangeEvent } from "@mui/material";
import {
  type ColumnDef,
  type ColumnFiltersState,
  flexRender,
  getCoreRowModel,
  useReactTable,
  getPaginationRowModel,
  type SortingState,
  getSortedRowModel,
  getFilteredRowModel,
} from "@tanstack/react-table";
import { useState } from "react";

import SearchIcon from "@mui/icons-material/Search";
import { initialAtivos } from "../../../services/initialAtivos";
import type {
  AtribuicaoFormData,
  DesalocacaoFormData,
} from "../../../schemas/ativo";
import { departamentos, usuarios } from "../../../types/TypesUsersManagement";
import { getColumns } from "./columns";
import { useAtivosQuery } from "../../../hooks/useAtivos";
import type { Ativo } from "../../../types";
import TableDialog from "./table/TableDialog";
import NotificationApi from "../../../components/notificationApi";
import { getApiErrorMessage } from "../../../utils/error";
import { useFormDialog } from "../../../hooks/useFormDialog";

// type Mode =
//   | "criar"
//   | "editar"
//   | "remover"
//   | "desalocar"
//   | "atribuir"
//   | "deletar";

// interface DataTableProps {
//   data: Ativo[];
// }

export function TableAtivos() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const {
    data: ativos = [],
    isLoading: loadingAtivos,
    error: errorAtivos,
  } = useAtivosQuery();

  // const [ativos, setAtivos] = useState<Ativo[]>(initialAtivos);
  // const [selectedAtivo, setSelectedAtivo] = useState<Ativo | null>(null);
  // const [dialogMode, setDialogMode] = useState<Mode | null>(null);
  // const [isDialogOpen, setIsDialogOpen] = useState(false);
  // const [isSubmitting, setIsSubmitting] = useState(false);

  // const [snack, setSnack] = useState({
  //   open: false,
  //   message: "",
  //   severity: "success" as "success" | "error" | "info" | "warning",
  // });

  // const notify = (
  //   message: string,
  //   severity: "success" | "error" | "info" | "warning"
  // ) => {
  //   setSnack({ open: true, message, severity });
  // };

  // const handleOpenDialog = (ativo: Ativo, mode: Mode) => {
  //   setSelectedAtivo(ativo);
  //   setDialogMode(mode);
  //   setIsDialogOpen(true);
  // };

  // const handleCloseDialog = () => {
  //   setIsDialogOpen(false);
  //   setDialogMode(null);
  //   setSelectedAtivo(null);
  // };

  const {
    // openDialog,
    // handleOpenDialog,
    // handleCloseDialog,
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
  } = useFormDialog();

  const columns = getColumns(handleOpenDialogAtivos);

  // const handleChange = (event: SelectChangeEvent) => {
  //   setPage(event.target.value);
  // };

  const table = useReactTable<Ativo>({
    data: ativos,
    columns,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    onSortingChange: setSorting,
    getSortedRowModel: getSortedRowModel(),
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
      columnFilters,
    },
    initialState: {
      pagination: {
        pageIndex: 0,
        pageSize: 8,
      },
    },
  });

  // Opções de page size. Inclui o valor atual se não estiver presente, para evitar warning.
  // const basePageSizeOptions = [4, 10, 20, 50] as const;
  // const currentPageSize = table.getState().pagination.pageSize;

  // const pageSizeOptions = useMemo(() => {
  //   const set = new Set<number>(basePageSizeOptions);
  //   if (!set.has(currentPageSize)) set.add(currentPageSize);
  //   return Array.from(set).sort((a, b) => a - b);
  // }, [currentPageSize]);

  // Contagens úteis

  // const totalFiltered = table.getFilteredRowModel().rows.length;
  // const { pageIndex, pageSize } = table.getState().pagination;
  // const start = totalFiltered === 0 ? 0 : pageIndex * pageSize + 1;
  // const end = Math.min((pageIndex + 1) * pageSize, totalFiltered);

  // onChange do Select para ajustar o page size (aceita números e um "Todos")
  // const handlePageSizeChange = (event: SelectChangeEvent<string>) => {
  //   const value = event.target.value;
  //   if (value === "all") {
  //     const all = table.getPrePaginationRowModel().rows.length;
  //     table.setPageSize(all);
  //     // opcional: resetar para a primeira página
  //     table.setPageIndex(0);
  //   } else {
  //     const next = Number(value);
  //     table.setPageSize(next);
  //     // opcional: resetar página para evitar índices inválidos
  //     table.setPageIndex(0);
  //   }
  // };

  const totalRows = ativos.length;

  // const handleSubmitDialog = async (
  //   data: AtribuicaoFormData | DesalocacaoFormData
  // ) => {
  //   if (!selectedAtivo || !dialogMode) return;
  //   setIsSubmitting(true);

  //   try {
  //     await new Promise((resolve) => setTimeout(resolve, 800)); // simula API

  //     if (dialogMode === "atribuir" || dialogMode === "editar") {
  //       const atrib = data as AtribuicaoFormData;
  //       const responsavel =
  //         atrib.tipoResponsavel === "usuario"
  //           ? usuarios.find((u) => u.id === atrib.responsavelId)
  //           : departamentos.find((d) => d.id === atrib.responsavelId);

  //       if (!responsavel) throw new Error("Responsável não encontrado");

  //       setAtivos((prev) =>
  //         prev.map((a) =>
  //           a.id === selectedAtivo.id
  //             ? {
  //                 ...a,
  //                 responsavel: {
  //                   tipo: atrib.tipoResponsavel,
  //                   id: responsavel.id,
  //                   nome: responsavel.nome,
  //                   dataInicial: atrib.dataInicial,
  //                 },
  //                 status: "em-uso",
  //               }
  //             : a
  //         )
  //       );
  //     }

  //     if (dialogMode === "desalocar") {
  //       setAtivos((prev) =>
  //         prev.map((a) =>
  //           a.id === selectedAtivo.id
  //             ? { ...a, responsavel: undefined, status: "disponivel" }
  //             : a
  //         )
  //       );
  //     }

  //     handleCloseDialog();
  //   } catch (err) {
  //     console.error(err);
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  // const handleSubmitDialog = async (data: any) => {
  //   console.log("Dados da empresa:", data);
  // };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            id="filter"
            name="filter"
            type="text"
            placeholder="Buscar por código, nome ou categoria..."
            onChange={(event) =>
              table.setGlobalFilter(String(event.target.value))
            }
            className="w-full pl-10 rounded-lg bg-gray-200/50 px-3 py-2 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />
        </div>

        <div className="flex items-center gap-4">
          <div className="text-sm text-gray-700">
            Total: <span className="font-semibold">{totalRows}</span> ativos
          </div>
        </div>
      </div>

      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
        <table className="w-full divide-y divide-gray-200 text-sm">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr className="bg-gray-50" key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <th
                      key={header.id}
                      className="h-10 px-2 font-medium align-middle whitespace-nowrap"
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody className="divide-y divide-gray-200">
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <tr
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  className="hover:bg-gray-50"
                  // className="hover:bg-black hover:text-white even:bg-[#E8E8E8] transition-all text-center"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="p-2 align-middle whitespace-nowrap"
                    >
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center text-gray-500 py-8"
                >
                  Nenhum ativo encontrado
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {dialogMode && selectedAtivo && (
        <TableDialog
          open={isDialogOpen}
          onClose={handleCloseDialogAtivos}
          ativo={selectedAtivo}
          mode={dialogMode}
          isLoading={isLoading}
          snack={snack}
          setSnack={setSnack}
          resetForm={resetForm}
          notify={notify}
          setIsLoading={setIsLoading}
          setResetForm={setResetForm}
        />
      )}

      <NotificationApi
        message={snack.message}
        open={snack.open}
        setOpen={(value: any) => setSnack({ ...snack, open: value })}
        severity={snack.severity}
      />

      {/* {dialogMode && selectedAtivo && (
        <TableDialog
          mode={dialogMode}
          ativo={selectedAtivo}
          open={isDialogOpen}
          onClose={handleCloseDialog}
          onSubmit={handleSubmitDialog}
          isSubmitting={isSubmitting}
        />
      )} */}

      {/* <div className="flex items-center justify-center gap-8 space-x-2 py-4">
        <Pagination
          count={table.getPageCount()}
          page={table.getState().pagination.pageIndex + 1}
          onChange={(_, page) => table.setPageIndex(page - 1)}
          variant="outlined"
          shape="rounded"
          sx={{
            "& .MuiPaginationItem-root": {
              "&.Mui-selected": {
                backgroundColor: "#000",
                color: "#fff",
              },
            },
          }}
        />
      </div> */}
    </div>
  );
}
