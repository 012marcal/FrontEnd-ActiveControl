import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { empresaService } from "../services/empresaService";
import { type Empresa } from "../types";

export function useEmpresasQuery() {
  return useQuery<Empresa[], Error>({
    queryKey: ["empresas"],
    queryFn: empresaService.getAll,
  });
}

export function useEmpresaByIdQuery(id: number | undefined) {
  return useQuery<Empresa, Error>({
    queryKey: ["empresas", id],
    queryFn: () => empresaService.getById(id as number),
    enabled: typeof id === "number",
  });
}

export function useCreateEmpresa() {
  const queryClient = useQueryClient();
  return useMutation<Empresa, Error, Omit<Empresa, "id">>({
    mutationFn: (data) => empresaService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["empresas"] });
    },
  });
}

export function useUpdateEmpresa() {
  const queryClient = useQueryClient();
  return useMutation<Empresa, Error, { id: number; data: Partial<Empresa> }>({
    mutationFn: ({ id, data }) => empresaService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["empresas"] });
      queryClient.invalidateQueries({ queryKey: ["empresas", id] });
    },
  });
}

export function useDeleteEmpresa() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: (id) => empresaService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["empresas"] });
    },
  });
}
