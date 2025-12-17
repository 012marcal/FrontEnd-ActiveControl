import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { modeloAtivoService } from "../services/modeloAtivoService";
import { type ModeloAtivo } from "../types";

export function useModelosAtivoQuery() {
  return useQuery<ModeloAtivo[], Error>({
    queryKey: ["modelosAtivo"],
    queryFn: modeloAtivoService.getAll,
  });
}

export function useModeloAtivoByIdQuery(id: number | undefined) {
  return useQuery<ModeloAtivo, Error>({
    queryKey: ["modelosAtivo", id],
    queryFn: () => modeloAtivoService.getById(id as number),
    enabled: typeof id === "number",
  });
}

export function useCreateModeloAtivo() {
  const queryClient = useQueryClient();
  return useMutation<ModeloAtivo, Error, Omit<ModeloAtivo, "id">>({
    mutationFn: (data) => modeloAtivoService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["modelosAtivo"] });
    },
  });
}

export function useUpdateModeloAtivo() {
  const queryClient = useQueryClient();
  return useMutation<
    ModeloAtivo,
    Error,
    { id: number; data: Partial<ModeloAtivo> }
  >({
    mutationFn: ({ id, data }) => modeloAtivoService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["modelosAtivo"] });
      queryClient.invalidateQueries({ queryKey: ["modelosAtivo", id] });
    },
  });
}

export function useDeleteModeloAtivo() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: (id) => modeloAtivoService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["modelosAtivo"] });
    },
  });
}
