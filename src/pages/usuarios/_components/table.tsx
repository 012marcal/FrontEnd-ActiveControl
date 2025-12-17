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
import type { Usuario } from "../../../types/TypesUsersManagement";
import { initialUsuarios } from "../../../services/initialUsuarios";
import TableDialog from "./dialog";
import { getColumns } from "./columns";
import { useUsuariosQuery } from "../../../hooks/useUsuarios";
import { useFormDialog } from "../../../hooks/useFormDialog";

type Mode =
  | "criar"
  | "editar"
  | "remover"
  | "desalocar"
  | "atribuir"
  | "deletar";

interface DataTableProps {
  data: Usuario[];
}

export function TableUsuarios({ data }: DataTableProps) {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const {
    data: usuarios = [],
    isLoading: loadingUsuarios,
    error: errorUsuarios,
  } = useUsuariosQuery();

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

  const table = useReactTable({
    data: usuarios,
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
        pageSize: data.length,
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
  const totalRows = data.length;

  const usuariosAtivos = usuarios.filter(
    (users) => users.status === "ativo"
  ).length;

  const usuariosVinculados = usuarios.filter(
    (users) => users.vinculo
  ).length;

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

  // const handleSubmitDialog = async (
  //   data: AtribuicaoFormData | DesalocacaoFormData
  // ) => {
  //   if (!selectedAtivo || !dialogMode) return;
  //   setIsSubmitting(true);

  //   try {
  //     await new Promise((resolve) => setTimeout(resolve, 800)); // simula API

  //     if (dialogMode === "vincular" || dialogMode === "editar") {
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

  //     if (dialogMode === "remover") {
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

  const handleSubmitDialog = async (data: any) => {
    console.log("Dados da empresa:", data);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            id="filter"
            name="filter"
            type="text"
            placeholder="Buscar por nome, email, departamento ou cargo..."
            onChange={(event) =>
              table.setGlobalFilter(String(event.target.value))
            }
            className="w-full pl-10 rounded-lg bg-gray-200/50 px-3 py-2 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />
        </div>

        <div className="flex items-center gap-7">
          {/* <div className="text-sm text-gray-700">
            <span className="font-semibold">{usuariosAtivos}</span> ativos
          </div>
          <div className="text-sm text-gray-700">
            <span className="font-semibold">{usuariosVinculados}</span>{" "}
            vinculados
          </div> */}
          <div className="text-sm text-gray-700">
            Total: <span className="font-semibold">{totalRows}</span> usuários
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
          mode={dialogMode}
          ativo={selectedAtivo}
          open={isDialogOpen}
          onClose={handleCloseDialog}
          onSubmit={handleSubmitDialog}
          isSubmitting={isSubmitting}
        />
      )}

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
