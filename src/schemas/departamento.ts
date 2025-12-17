import z from "zod";

export const departamentoSchema = z.object({
  nome: z
    .string()
    .nonempty("Nome do departamento é obrigatório")
    .min(3, "Nome deve ter no mínimo 3 caracteres"),
  empresaId: z
    .number()
    .nullable()
    .refine((value: any) => value > 0, "Empresa é obrigatória"),
  // empresaId: z
  //   .string()
  //   .min(1, "Empresa é obrigatória")
  //   .transform((val) => Number(val))
  //   .refine((n) => n > 0, "Empresa é obrigatória"),

  enderecoSetor: z.string().nonempty("Endereço é obrigatório"),
  cidadeSetor: z.string().nonempty("Cidade é obrigatória"),
  ufSetor: z
    .string()
    .nullable()
    // .refine((value: any) => value > 0, "UF é obrigatória"),
    .refine((value) => value !== null && value !== "", "UF é obrigatória"),
  cep: z
    .string()
    .nonempty("CEP é obrigatório")
    .regex(/^\d{5}-\d{3}$/, "CEP inválido"),
  localizacaoInterna: z.string().optional(),
});

export type DepartamentoFormData = z.infer<typeof departamentoSchema>;
