import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ativoService } from "../services/ativoService";
import {
  type Ativo,
  type AtivoDepartamentoDto,
  type AtivoUsuarioDto,
} from "../types";

export function useAtivosQuery() {
  return useQuery<Ativo[], Error>({
    queryKey: ["ativos"],
    queryFn: ativoService.getAll,
  });
}

export function useAtivoByIdQuery(id: number | undefined) {
  return useQuery<Ativo, Error>({
    queryKey: ["ativos", id],
    queryFn: () => ativoService.getById(id as number),
    enabled: typeof id === "number",
  });
}

export function useCreateAtivo() {
  const queryClient = useQueryClient();
  return useMutation<Ativo, Error, Omit<Ativo, "id">>({
    mutationFn: (data) => ativoService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ativos"] });
    },
  });
}

export function useUpdateAtivo() {
  const queryClient = useQueryClient();
  return useMutation<Ativo, Error, { id: number; data: Partial<Ativo> }>({
    mutationFn: ({ id, data }) => ativoService.update(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["ativos"] });
      queryClient.invalidateQueries({ queryKey: ["ativos", id] });
    },
  });
}

export function useDeleteAtivo() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: (id) => ativoService.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ativos"] });
    },
  });
}

export function useAlocacaoAtivoUsuario() {
  const queryClient = useQueryClient();
  return useMutation<AtivoUsuarioDto, Error, Omit<AtivoUsuarioDto, "id">>({
    mutationFn: (data) => ativoService.atribuirUsuario(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ativos"] });
    },
  });
}

export function useAlocacaoAtivoDepartamento() {
  const queryClient = useQueryClient();
  return useMutation<AtivoUsuarioDto, Error, Omit<AtivoDepartamentoDto, "id">>({
    mutationFn: (data) => ativoService.atribuirDepartamento(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ativos"] });
    },
  });
}

export function useDesalocaAtivoUsuario() {
  const queryClient = useQueryClient();
  return useMutation<
    Ativo,
    Error,
    { id: number; data: Partial<AtivoUsuarioDto> }
  >({
    mutationFn: ({ id, data }) => ativoService.desalocarAtivoUsuario(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["ativos"] });
      queryClient.invalidateQueries({ queryKey: ["ativos", id] });
    },
  });
}

export function useDesalocaAtivoDepartamento() {
  const queryClient = useQueryClient();
  return useMutation<
    Ativo,
    Error,
    { id: number; data: Partial<AtivoDepartamentoDto> }
  >({
    mutationFn: ({ id, data }) =>
      ativoService.desalocarAtivoDepartamento(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["ativos"] });
      queryClient.invalidateQueries({ queryKey: ["ativos", id] });
    },
  });
}

// export function useUpdateAtivoUsuario() {
//   const queryClient = useQueryClient();
//   return useMutation<
//     Ativo,
//     Error,
//     { id: number; data: Partial<AtivoUsuarioDto> }
//   >({
//     mutationFn: ({ id, data }) => ativoService.ativoUsuarioUpdate(id, data),
//     onSuccess: (_, { id }) => {
//       queryClient.invalidateQueries({ queryKey: ["ativos"] });
//       queryClient.invalidateQueries({ queryKey: ["ativos", id] });
//     },
//   });
// }

export function useUpdateAtivoUsuario() {
  const queryClient = useQueryClient();
  return useMutation<Ativo, Error, { id: number }>({
    mutationFn: ({ id }) => ativoService.ativoUsuarioUpdate(id),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["ativos"] });
      queryClient.invalidateQueries({ queryKey: ["ativos", id] });
    },
  });
}

export function useUpdateAtivoDepartamento() {
  const queryClient = useQueryClient();
  return useMutation<
    Ativo,
    Error,
    { id: number; data: Partial<AtivoDepartamentoDto> }
  >({
    mutationFn: ({ id, data }) =>
      ativoService.ativoDepartamentoUpdate(id, data),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: ["ativos"] });
      queryClient.invalidateQueries({ queryKey: ["ativos", id] });
    },
  });
}

export function useAtivoCategoriaByIdQuery(id: number | undefined) {
  return useQuery({
    queryKey: ["ativos", id],
    queryFn: () => ativoService.getByAtivoCategoriaId(id as number),
    enabled: typeof id === "number",
  });
}

export function useAtivoUsuarioByIdQuery(id: number | undefined) {
  return useQuery({
    queryKey: ["ativos", id],
    queryFn: () => ativoService.getByAtivoUsuarioId(id as number),
    enabled: typeof id === "number",
  });
}
