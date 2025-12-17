import api from "./api";
import { type Cargo } from "../types";

export const cargoService = {
  getAll: () => api.get<Cargo[]>("/v1/Cargo").then((r) => r.data),
  getById: (id: number) =>
    api.get<Cargo>(`/v1/Cargo/${id}`).then((r) => r.data),

  create: (data: Omit<Cargo, "id">) =>
    api.post("/v1/Cargo", data).then((r) => r.data),

  update: (id: number, data: Partial<Cargo>) =>
    api.put(`/v1/Cargo/${id}`, data).then((r) => r.data),

  remove: (id: number) => api.delete(`/v1/Cargo/${id}`).then((r) => r.data),
};
