import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { categoriaAtivoService } from "../services/categoriaAtivoService";
import { type CategoriaAtivo } from "../types";

export function useCategoriasAtivoQuery() {
  return useQuery<CategoriaAtivo[], Error>({
    queryKey: ["categoriasAtivo"],
    queryFn: categoriaAtivoService.getAll,
  });
}

export function useCategoriaAtivoByIdQuery(id: number | undefined) {
  return useQuery<CategoriaAtivo, Error>({
    queryKey: ["categoriasAtivo", id],
    queryFn: () => categoriaAtivoService.getById(id as number),
    enabled: typeof id === "number",
  });
}

export function useCreateCategoriaAtivo() {
  const queryClient = useQueryClient();
  return useMutation<CategoriaAtivo, Error, Omit<CategoriaAtivo, "id">>({
    mutationFn: (data) => categoriaAtivoService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categoriasAtivo"] });
    },
  });
}

export function useUpdateCategoriaAtivo() {
  const queryClient = useQueryClient();
  return useMutation<
    CategoriaAtivo,
    Error,
    { id: number; data: Partial<CategoriaAtivo> }
  >({
    mutationFn: ({ id, data }) => categoriaAtivoService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["categoriasAtivo"] });
      queryClient.invalidateQueries({ queryKey: ["categoriasAtivo", id] });
    },
  });
}

export function useDeleteCategoriaAtivo() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: (id) => categoriaAtivoService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categoriasAtivo"] });
    },
  });
}
