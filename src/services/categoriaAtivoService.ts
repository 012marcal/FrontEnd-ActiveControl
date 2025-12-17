import api from "./api";
import { type CategoriaAtivo } from "../types";

export const categoriaAtivoService = {
  getAll: () =>
    api.get<CategoriaAtivo[]>("/v1/CategoriaAtivo").then((r) => r.data),
  getById: (id: number) =>
    api.get<CategoriaAtivo>(`/v1/CategoriaAtivo/${id}`).then((r) => r.data),

  create: (data: Omit<CategoriaAtivo, "id">) =>
    api.post("/v1/CategoriaAtivo", data).then((r) => r.data),

  update: (id: number, data: Partial<CategoriaAtivo>) =>
    api.put(`/v1/CategoriaAtivo/${id}`, data).then((r) => r.data),

  remove: (id: number) =>
    api.delete(`/v1/CategoriaAtivo/${id}`).then((r) => r.data),
};
