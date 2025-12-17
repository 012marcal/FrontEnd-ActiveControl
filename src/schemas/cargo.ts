import z from "zod";

export const cargoSchema = z.object({
  descricao: z
    .string()
    .nonempty("Descrição é obrigatório")
    .min(3, "Descrição deve ter no mínimo 3 caracteres"),
  cbo: z
    .string()
    .nonempty("CBO é obrigatório")
    .min(6, "CBO deve ter 6 dígitos (formato: 0000-00)"),
});

export type CargoFormData = z.infer<typeof cargoSchema>;
