import z from "zod";

export const modeloAtivoSchema = z.object({
  nome: z
    .string()
    .nonempty("Nome do modelo é obrigatório")
    .min(3, "Nome deve ter no mínimo 3 caracteres"),
  fabricante: z
    .string()
    .nonempty("Fabricante é obrigatório")
    .min(2, "Fabricante deve ter no mínimo 2 caracteres"),
  especificacoes: z
    .string()
    .nonempty("Especificações são obrigatórias")
    .min(10, "Especificações devem ter no mínimo 10 caracteres"),
});

export type ModeloAtivoFormData = z.infer<typeof modeloAtivoSchema>;
