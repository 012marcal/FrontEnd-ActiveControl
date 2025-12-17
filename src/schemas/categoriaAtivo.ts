import z from "zod";

export const categoriaAtivoSchema = z.object({
  nomeCategoria: z
    .string()
    .nonempty("Nome da categoria é obrigatório")
    .min(3, "Nome deve ter no mínimo 3 caracteres"),
});

export type CategoriaAtivoFormData = z.infer<typeof categoriaAtivoSchema>;
