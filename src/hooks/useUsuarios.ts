import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { usuarioService } from "../services/usuarioService";
import { type Usuario } from "../types";

export function useUsuariosQuery() {
  return useQuery<Usuario[], Error>({
    queryKey: ["usuarios"],
    queryFn: usuarioService.getAll,
  });
}

export function useUsuarioByIdQuery(id: number | undefined) {
  return useQuery<Usuario, Error>({
    queryKey: ["usuarios", id],
    queryFn: () => usuarioService.getById(id as number),
    enabled: typeof id === "number",
  });
}

export function useCreateUsuario() {
  const queryClient = useQueryClient();
  return useMutation<Usuario, Error, Omit<Usuario, "id">>({
    mutationFn: (data) => usuarioService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usuarios"] });
    },
  });
}

export function useUpdateUsuario() {
  const queryClient = useQueryClient();
  return useMutation<Usuario, Error, { id: number; data: Partial<Usuario> }>({
    mutationFn: ({ id, data }) => usuarioService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["usuarios"] });
      queryClient.invalidateQueries({ queryKey: ["usuarios", id] });
    },
  });
}

export function useDeleteUsuario() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: (id) => usuarioService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["usuarios"] });
    },
  });
}
