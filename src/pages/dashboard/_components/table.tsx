import {
  FormControl,
  MenuItem,
  Pagination,
  Select,
  TextField,
  type SelectChangeEvent,
} from "@mui/material";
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
import { useMemo, useState } from "react";
import SearchIcon from "@mui/icons-material/Search";
import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";

import ArrowDropUpIcon from "@mui/icons-material/ArrowDropUp";
import { useAtivosQuery, useDeleteAtivo } from "../../../hooks/useAtivos";
import type { Ativo } from "../../../types";
import { columns } from "./columns";
import NotificationApi from "../../../components/notificationApi";
import { DialogExcluir } from "./dialog-excluir";

interface DataTableProps<TData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
}

export function TableDashboard() {
  const [sorting, setSorting] = useState<SortingState>([]);
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([]);

  const {
    data: ativos = [],
    isLoading: loadingAtivos,
    error,
  } = useAtivosQuery();

  // const [ativos, setAtivos] = useState<Ativo[]>(initialAtivos);
  // const [selectedAtivo, setSelectedAtivo] = useState<Ativo | null>(null);
  // const [dialogMode, setDialogMode] = useState<Mode | null>(null);
  // const [isDialogOpen, setIsDialogOpen] = useState(false);
  // const [isSubmitting, setIsSubmitting] = useState(false);

  // const handleChange = (event: SelectChangeEvent) => {
  //   setPage(event.target.value);
  // };

  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedAtivo, setSelectedAtivo] = useState<Ativo | null>(null);

  const [snack, setSnack] = useState({
    open: false,
    message: "",
    severity: "success" as "success" | "error" | "info" | "warning",
  });

  const notify = (message: string, severity: any) => {
    setSnack({ open: true, message, severity });
  };

  const table = useReactTable<Ativo>({
    data: ativos,
    columns: columns({
      onDeleteClick: (ativo: any) => {
        setSelectedAtivo(ativo);
        setDialogOpen(true);
      },
      notify,
    }),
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
  const basePageSizeOptions = [4, 8, 10, 20, 50] as const;
  const currentPageSize = table.getState().pagination.pageSize;

  const pageSizeOptions = useMemo(() => {
    const set = new Set<number>(basePageSizeOptions);
    if (!set.has(currentPageSize)) set.add(currentPageSize);
    return Array.from(set).sort((a, b) => a - b);
  }, [currentPageSize]);

  const handlePageSizeChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    if (value === "all") {
      const all = table.getPrePaginationRowModel().rows.length;
      table.setPageSize(all);
      // opcional: resetar para a primeira página
      table.setPageIndex(0);
    } else {
      const next = Number(value);
      table.setPageSize(next);
      // opcional: resetar página para evitar índices inválidos
      table.setPageIndex(0);
    }
  };

  const totalRows = ativos.length;

  return (
    <div>
      <div className="hidden w-full md:flex items-center justify-between px-1 gap-8">
        <div className="flex w-full items-center justify-between gap-8 space-x-4">
          <div className="relative flex-1 max-w-md">
            <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
            <input
              id="filter"
              name="filter"
              type="text"
              placeholder="Buscar por ativo, ano ou categoria..."
              onChange={(event) =>
                table.setGlobalFilter(String(event.target.value))
              }
              className="w-full pl-10 rounded-lg bg-gray-200/50 px-3 py-2 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
            />
          </div>

          <div className="flex items-center gap-4 px-2">
            <Select
              id="select"
              name="select"
              label="Selecione o total"
              value={String(currentPageSize)}
              onChange={handlePageSizeChange}
              sx={{ m: 1 }}
              size="small"
            >
              {pageSizeOptions.map((opt) => (
                <MenuItem key={opt} value={String(opt)}>
                  {opt}
                </MenuItem>
              ))}
              {/* Opção "Todos"
              <MenuItem value="all">Todos</MenuItem> */}
            </Select>

            <p className="text-sm font-medium text-black">Total {totalRows}</p>
          </div>

          {/* <TextField
            id="filter"
            name="filter"
            label="Filtrar Ativo"
            variant="outlined"
            value={(table.getColumn("ativo")?.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              table.getColumn("ativo")?.setFilterValue(event.target.value)
            }
            size="small"
            className="max-w-sm"
          /> */}
        </div>

        {/* <p className="md:space-x-3 text-black font-medium text-base">
          Historico
        </p> */}
      </div>

      {/* <div className="md:hidden flex flex-col gap-8 items-center justify-between p-4">
        <div className="flex flex-row w-full lg:flex-row justify-between items-center gap-8 space-x-4">
          <p className="text-sm font-medium text-black">Total {totalRows}</p>

          <p className="md:space-x-3 text-black font-medium text-base">
            Historico
          </p>
        </div>

        <FormControl sx={{ m: 1 }} size="small">
          <Select
            id="page-size-select"
            value={String(currentPageSize)}
            onChange={handlePageSizeChange}
          >
            {pageSizeOptions.map((opt) => (
              <MenuItem key={opt} value={String(opt)}>
                {opt}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          id="outlined-basic"
          label="Filtrar Ativo"
          variant="outlined"
          value={(table.getColumn("ativo")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("ativo")?.setFilterValue(event.target.value)
          }
          size="small"
          className="max-w-sm"
          fullWidth
        />
      </div> */}

      <div className="overflow-auto w-full max-h-96 border border-gray-200 bg-white rounded-lg mt-4">
        <table className="min-w-[1110px] w-full divide-y divide-gray-200 text-sm">
          <thead className="sticky top-0 z-10">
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
                  className="hover:bg-gray-50 "
                  // className="hover:bg-black hover:text-white even:bg-[#E8E8E8] transition-all text-center"
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="px-2 py-4 align-middle whitespace-nowrap"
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
                <td colSpan={10} className="text-center text-gray-500 py-8">
                  Sem resultados
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-center gap-8 space-x-2 py-4">
        <Pagination
          hidden={ativos.length === 0}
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
              // "&:hover": {
              //   backgroundColor: "#115293",
              // },
            },
          }}
        />
      </div>

      <DialogExcluir
        open={dialogOpen}
        ativo={selectedAtivo}
        onClose={() => setDialogOpen(false)}
        onSuccess={() => {
          notify("Ativo removido com sucesso!", "success");
          setDialogOpen(false);
        }}
      />

      <NotificationApi
        message={snack.message}
        open={snack.open}
        setOpen={(value: any) => setSnack({ ...snack, open: value })}
        severity={snack.severity}
      />
    </div>
  );
}
