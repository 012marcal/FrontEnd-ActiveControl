import api from "./api";
import {
  type Ativo,
  type AtivoDepartamentoDto,
  type AtivoUsuarioDto,
} from "../types";

export const ativoService = {
  getAll: () => api.get<Ativo[]>("/v1/Ativo/Completo").then((r) => r.data),

  getById: (id: number) =>
    api.get<Ativo>(`/v1/Ativo/${id}`).then((r) => r.data),

  create: (data: Omit<Ativo, "id">) =>
    api.post("/v1/Ativo", data).then((r) => r.data),

  update: (id: number, data: Partial<Ativo>) =>
    api.put(`/v1/Ativo/${id}`, data).then((r) => r.data),

  remove: (id: number) => api.delete(`/v1/Ativo/${id}`).then((r) => r.data),

  getByAtivoCategoriaId: (id: number) =>
    api.get(`/v1/CategoriaAtivo/${id}`).then((r) => r.data),

  getByAtivoModeloId: (id: number) =>
    api.get<Ativo>(`/v1/Ativo/modelo/${id}`).then((r) => r.data),

  getByAtivoDepartamentoId: (id: number) =>
    api.get<Ativo>(`/v1/Ativo/departamento/${id}`).then((r) => r.data),

  getByAtivoUsuarioId: (id: number) =>
    api.get<Ativo>(`/v1/AtivoUsuario/${id}`).then((r) => r.data),

  atribuirUsuario: (dto: AtivoUsuarioDto) =>
    api.post("/v1/AtivoUsuario", dto).then((r) => r.data),

  atribuirDepartamento: (dto: AtivoDepartamentoDto) =>
    api.post("/v1/AtivoDepartamento", dto).then((r) => r.data),

  // ativoUsuarioUpdate: (id: number, data: Partial<AtivoUsuarioDto>) =>
  //   api.put(`/v1/AtivoUsuario/${id}`, data).then((r) => r.data),

  ativoUsuarioUpdate: (id: number) =>
    api.put(`/v1/Ativo/${id}`).then((r) => r.data),

  ativoDepartamentoUpdate: (id: number, data: Partial<AtivoDepartamentoDto>) =>
    api.put(`/v1/AtivoDepartamento/${id}`, data).then((r) => r.data),

  // desalocarAtivousuario: (dto: AtivoUsuarioDto) =>
  //   api.post("/v1/AtivoUsuario", dto).then((r) => r.data),

  desalocarAtivoUsuario: (id: number, data: Partial<AtivoUsuarioDto>) =>
    api.put(`/v1/AtivoUsuario/ativo/${id}/encerrar`, data).then((r) => r.data),

  desalocarAtivoDepartamento: (
    id: number,
    data: Partial<AtivoDepartamentoDto>
  ) =>
    api
      .put(`/v1/AtivoDepartamento/ativo/${id}/encerrar`, data)
      .then((r) => r.data),
};
