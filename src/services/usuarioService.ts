import api from "./api";
import { type Usuario } from "../types";

export const usuarioService = {
  getAll: () => api.get<Usuario[]>("/v1/Usuario").then((r) => r.data),
  getById: (id: number) =>
    api.get<Usuario>(`/v1/Usuario/${id}`).then((r) => r.data),

  create: (data: Omit<Usuario, "id">) =>
    api.post("/v1/Usuario", data).then((r) => r.data),

  update: (id: number, data: Partial<Usuario>) =>
    api.put(`/v1/Usuario/${id}`, data).then((r) => r.data),

  remove: (id: number) => api.delete(`/v1/Usuario/${id}`).then((r) => r.data),
};
