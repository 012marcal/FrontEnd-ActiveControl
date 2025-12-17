import z from "zod";

export const usuarioSchema = z.object({
  nomeCompleto: z
    .string()
    .nonempty("Nome completo é obrigatório")
    .min(3, "Nome deve ter no mínimo 3 caracteres"),
  cpf: z
    .string()
    .nonempty("CPF é obrigatório")
    .max(14, "CPF deve ter no máximo 14 caracteres")
    .regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, "CPF inválido"),

  email: z
    .string()
    .trim()
    .min(1, { error: "Email é obrigatório" })
    .pipe(z.email({ error: "Email inválido" })),

  senha: z
    .string()
    .nonempty("Senha é obrigatória")
    .min(6, "Senha deve ter no mínimo 6 caracteres"),
  role: z
    .number()
    .nullable()
    .refine((value: any) => value > 0, "Função é obrigatória"),
});

export type UsuarioFormData = z.infer<typeof usuarioSchema>;
