import api from "./api";
import { type Departamento } from "../types";

export const departamentoService = {
  getAll: () => api.get<Departamento[]>("/v1/Departamento").then((r) => r.data),
  getById: (id: number) =>
    api.get<Departamento>(`/v1/Departamento/${id}`).then((r) => r.data),

  create: (data: Omit<Departamento, "id">) =>
    api.post("/v1/Departamento", data).then((r) => r.data),

  update: (id: number, data: Partial<Departamento>) =>
    api.put(`/v1/Departamento/${id}`, data).then((r) => r.data),

  remove: (id: number) =>
    api.delete(`/v1/Departamento/${id}`).then((r) => r.data),
};
