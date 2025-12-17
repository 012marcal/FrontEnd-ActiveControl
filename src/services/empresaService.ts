import api from "./api";
import { type Empresa } from "../types";

export const empresaService = {
  getAll: () => api.get<Empresa[]>("/v1/Empresa").then((res) => res.data),
  getById: (id: number) =>
    api.get<Empresa>(`/v1/Empresa/${id}`).then((res) => res.data),
  create: (data: Omit<Empresa, "id">) =>
    api.post("/v1/Empresa", data).then((res) => res.data),
  update: (id: number, data: Partial<Empresa>) =>
    api.put(`/v1/Empresa/${id}`, data).then((res) => res.data),
  remove: (id: number) => api.delete(`/v1/Empresa/${id}`).then((res) => res.data),
};
