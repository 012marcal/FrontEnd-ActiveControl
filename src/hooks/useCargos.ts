import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { cargoService } from "../services/cargoService";
import { type Cargo } from "../types";

export function useCargosQuery() {
  return useQuery<Cargo[], Error>({
    queryKey: ["cargos"],
    queryFn: cargoService.getAll,
  });
}

export function useCargoByIdQuery(id: number | undefined) {
  return useQuery<Cargo, Error>({
    queryKey: ["cargos", id],
    queryFn: () => cargoService.getById(id as number),
    enabled: typeof id === "number",
  });
}

export function useCreateCargo() {
  const queryClient = useQueryClient();
  return useMutation<Cargo, Error, Omit<Cargo, "id">>({
    mutationFn: (data) => cargoService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cargos"] });
    },
  });
}

export function useUpdateCargo() {
  const queryClient = useQueryClient();
  return useMutation<Cargo, Error, { id: number; data: Partial<Cargo> }>({
    mutationFn: ({ id, data }) => cargoService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["cargos"] });
      queryClient.invalidateQueries({ queryKey: ["cargos", id] });
    },
  });
}

export function useDeleteCargo() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: (id) => cargoService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["cargos"] });
    },
  });
}
