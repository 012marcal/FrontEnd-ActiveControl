import api from "./api";
import { type ModeloAtivo } from "../types";

export const modeloAtivoService = {
  getAll: () => api.get<ModeloAtivo[]>("/v1/ModeloAtivo").then((r) => r.data),
  getById: (id: number) =>
    api.get<ModeloAtivo>(`/v1/ModeloAtivo/${id}`).then((r) => r.data),

  create: (data: Omit<ModeloAtivo, "id">) =>
    api.post("/v1/ModeloAtivo", data).then((r) => r.data),

  update: (id: number, data: Partial<ModeloAtivo>) =>
    api.put(`/v1/ModeloAtivo/${id}`, data).then((r) => r.data),

  remove: (id: number) =>
    api.delete(`/v1/ModeloAtivo/${id}`).then((r) => r.data),
};
