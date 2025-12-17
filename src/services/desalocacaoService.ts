import api from "./api";
import {
  type Ativo,
  type AtivoDepartamentoDto,
  type AtivoUsuarioDto,
} from "../types";

export const ativoService = {
  atribuirUsuario: (dto: AtivoUsuarioDto) =>
    api.post("/v1/Ativo", dto).then((r) => r.data),

  atribuirDepartamento: (dto: AtivoDepartamentoDto) =>
    api.post("/v1/Ativo", dto).then((r) => r.data),

  //   create: (data: Omit<Ativo, "id">) =>
  //     api.post("/v1/Ativo", data).then((r) => r.data),

  //   update: (id: number, data: Partial<Ativo>) =>
  //     api.put(`/v1/Ativo/${id}`, data).then((r) => r.data),

  //   remove: (id: number) => api.delete(`/v1/Ativo/${id}`).then((r) => r.data),

  //   getByAtivoCategoriaId: (id: number) =>
  //     api.get<Ativo[]>(`/v1/Ativo/categoria/${id}`).then((r) => r.data),

  //   getByAtivoModeloId: (id: number) =>
  //     api.get<Ativo[]>(`/v1/Ativo/modelo/${id}`).then((r) => r.data),

  //   getByAtivoDepartamentoId: (id: number) =>
  //     api.get<Ativo[]>(`/v1/Ativo/departamento/${id}`).then((r) => r.data),

  //   getByAtivoUsuarioId: (id: number) =>
  //     api.get<Ativo[]>(`/v1/Ativo/usuario/${id}`).then((r) => r.data),
};
