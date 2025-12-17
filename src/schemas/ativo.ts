import z from "zod";

export const atribuicaoFormData = z.object({
  tipoResponsavel: z.enum(["Usuario", "Departamento"]).refine((val) => !!val, {
    message: "O tipo de responsável é obrigatório",
  }),
  responsavelId: z
    .number()
    .nullable()
    .refine((value: any) => value > 0, "Responsável é obrigatório"),
  dataInicio: z.string().min(1, "Data Inicial é obrigatório"),
  observacoes: z.string().optional(),
  dataFim: z.string().optional().nullable(),
});

export const desalocacaoFormData = z.object({
  dataFim: z.string().min(1, "Data final é obrigatória"),
  motivoDesalocacao: z.string().optional(),
});

export const ativoSchema = z.object({
  ativoNome: z
    .string()
    .nonempty("Nome do ativo é obrigatório")
    .min(3, "Nome deve ter no mínimo 3 caracteres"),
  numPatrimonio: z.string().min(1, "Número do patrimônio é obrigatório"),
  numSerie: z.string().min(1, "Número de série é obrigatório"),
  valorAquisicao: z
    .number({
      error: "Valor de aquisição é obrigatório",
    })
    .min(0, "Valor deve ser positivo"),
  dataAquisicao: z.string().min(1, "Data de aquisição é obrigatória"),
  modeloAtivoId: z
    .number()
    .nullable()
    .refine((value: any) => value > 0, "Modelo é obrigatório"),
  categoriaAtivoId: z
    .number()
    .nullable()
    .refine((value: any) => value > 0, "Categoria é obrigatória"),
  vidaUtilEstimadaAnos: z
    .number({
      error: "Vida útil é obrigatória",
    })
    .min(1, "Vida útil deve ser no mínimo 1 ano")
    .max(99, "Vida útil deve ser no máximo 99 anos"),
  taxaDepreciacaoAnual: z
    .number({
      error: "Taxa de depreciação é obrigatória",
    })
    .min(0, "Taxa deve ser no mínimo 0%")
    .max(100, "Taxa deve ser no máximo 100%"),
});

export type AtribuicaoFormData = z.infer<typeof atribuicaoFormData>;

export type DesalocacaoFormData = z.infer<typeof desalocacaoFormData>;

export type AtivoFormData = z.infer<typeof ativoSchema>;
