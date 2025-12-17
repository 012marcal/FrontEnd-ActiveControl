import z from "zod";

// export const empresaFormData = z.object({
//   razaoSocial: z.string().min(1, "Razão Social é obrigatória"),
//   nomeFantasia: z.string().min(1, "Nome Fantasia é obrigatório"),
//   cnpj: z
//     .string()
//     .min(1, "CNPJ é obrigatório")
//     .transform((cnpj) =>
//       cnpj
//         .replace(/\D/g, "")
//         .replace(/^(\d{2})(\d)/, "$1.$2")
//         .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
//         .replace(/\.(\d{3})(\d)/, ".$1/$2")
//         .replace(/(\d{4})(\d)/, "$1-$2")
//     )
//     .refine((cnpj) => cnpj.length === 14, {
//       message: "CNPJ deve ter 14 dígitos",
//     }),
//   email: z.email("Digite um email válido"),
//   telContato: z
//     .string()
//     .min(4, "No mínimo 4 caracteres")
//     .transform((numero) =>
//       numero
//         .replace(/\D/g, "")
//         .replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3")
//     )
//     .refine((numero) => numero.length === 11, {
//       message: "Número deve ter 11 dígitos",
//     }),
//   enderecoEmpresa: z.string().min(4, "No mínimo 4 caracteres"),
//   cidadeEmpresa: z.string().min(4, "No mínimo 4 caracteres"),
//   ufEmpresa: z.string().min(2, "No mínimo 2 caracteres"),
// });

export const empresaSchema = z.object({
  razaoSocial: z
    .string()
    .nonempty("Razão social é obrigatória")
    .min(3, "Razão social deve ter no mínimo 3 caracteres"),
  nomeFantasia: z.string().min(1, "Nome fantasia é obrigatório"),
  cnpj: z
    .string()
    .nonempty("CNPJ é obrigatório")
    .regex(/^\d{2}\.\d{3}\.\d{3}\/\d{4}-\d{2}$/, "CNPJ inválido"),
  email: z.email("Email inválido"),
  telContato: z
    .string()
    .nonempty("Telefone é obrigatório")
    .regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, "Telefone inválido"),
  enderecoEmpresa: z.string().min(1, "Endereço é obrigatório"),
  cidadeEmpresa: z.string().min(1, "Cidade é obrigatória"),
  ufEmpresa: z.string().min(2, "UF é obrigatória"),
});

export type EmpresaFormData = z.infer<typeof empresaSchema>;
