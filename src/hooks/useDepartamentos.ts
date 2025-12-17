import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { departamentoService } from "../services/departamentoService";
import { type Departamento } from "../types";

export function useDepartamentosQuery() {
  return useQuery<Departamento[], Error>({
    queryKey: ["departamentos"],
    queryFn: departamentoService.getAll,
  });
}

export function useDepartamentoByIdQuery(id: number | undefined) {
  return useQuery<Departamento, Error>({
    queryKey: ["departamentos", id],
    queryFn: () => departamentoService.getById(id as number),
    enabled: typeof id === "number",
  });
}

export function useCreateDepartamento() {
  const queryClient = useQueryClient();
  return useMutation<Departamento, Error, Omit<Departamento, "id">>({
    mutationFn: (data) => departamentoService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departamentos"] });
    },
  });
}

export function useUpdateDepartamento() {
  const queryClient = useQueryClient();
  return useMutation<
    Departamento,
    Error,
    { id: number; data: Partial<Departamento> }
  >({
    mutationFn: ({ id, data }) => departamentoService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["departamentos"] });
      queryClient.invalidateQueries({ queryKey: ["departamentos", id] });
    },
  });
}

export function useDeleteDepartamento() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: (id) => departamentoService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["departamentos"] });
    },
  });
}
