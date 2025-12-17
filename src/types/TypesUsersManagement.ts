export type Usuario = {
  id: string;
  nomeCompleto: string;
  email: string;
  status: "ativo" | "inativo";
  vinculo?: {
    departamentoId: string;
    departamentoNome: string;
    cargoId: string;
    cargoNome: string;
    dataInicio: string;
  };
};

export type VinculoFormData = {
  departamentoId: string;
  cargoId: string;
  dataInicio: string;
  observacoes: string;
};

export type RemocaoVinculoFormData = {
  dataFim: string;
  motivoRemocao: string;
};

export const usuarios = [
  {
    id: "1",
    nome: "João Silva",
    cargo: "Desenvolvedor",
  },
  {
    id: "2",
    nome: "Maria Santos",
    cargo: "Gerente de Projetos",
  },
  {
    id: "3",
    nome: "Pedro Oliveira",
    cargo: "Analista de TI",
  },
  {
    id: "4",
    nome: "Ana Costa",
    cargo: "Designer",
  },
  {
    id: "5",
    nome: "Carlos Mendes",
    cargo: "Contador",
  },
];

export const departamentos = [
  {
    id: "1",
    nome: "TI - Tecnologia da Informação",
  },

  {
    id: "2",
    nome: "RH - Recursos Humanos",
  },

  {
    id: "3",
    nome: "Financeiro",
  },

  {
    id: "4",
    nome: "Operações",
  },

  {
    id: "5",
    nome: "Marketing",
  },

  {
    id: "6",
    nome: "Comercial",
  },
];

export const cargos = [
  {
    id: "1",
    nome: "Desenvolvedor",
    nivel: "Junior/Pleno/Sênior",
  },

  {
    id: "2",
    nome: "Gerente de Projetos",
    nivel: "Gerencial",
  },

  {
    id: "3",
    nome: "Analista de TI",
    nivel: "Pleno",
  },

  {
    id: "4",
    nome: "Designer",
    nivel: "Junior/Pleno/Sênior",
  },

  {
    id: "5",
    nome: "Contador",
    nivel: "Pleno",
  },

  {
    id: "6",
    nome: "Assistente Administrativo",
    nivel: "Junior",
  },

  {
    id: "7",
    nome: "Coordenador",
    nivel: "Coordenação",
  },

  {
    id: "8",
    nome: "Diretor",
    nivel: "Executivo",
  },

  {
    id: "9",
    nome: "Analista de RH",
    nivel: "Pleno",
  },

  {
    id: "10",
    nome: "Vendor",
    nivel: "Junior/Pleno",
  },
];
