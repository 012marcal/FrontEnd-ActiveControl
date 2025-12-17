import type { Usuario } from "../types/TypesUsersManagement";

export const initialUsuarios: Usuario[] = [
  {
    id: "1",
    nome: "João Silva",
    email: "joao.silva@empresa.com",
    status: "ativo",
    vinculo: {
      departamentoId: "1",
      departamentoNome: "TI - Tecnologia da Informação",
      cargoId: "1",
      cargoNome: "Desenvolvedor",
      dataInicio: "2024-01-15",
    },
  },

  {
    id: "2",
    nome: "Maria Santos",
    email: "maria.santos@empresa.com",
    status: "ativo",
    vinculo: {
      departamentoId: "1",
      departamentoNome: "TI - Tecnologia da Informação",
      cargoId: "2",
      cargoNome: "Gerente de Projetos",
      dataInicio: "2023-11-01",
    },
  },

  {
    id: "3",
    nome: "Pedro Oliveira",
    email: "pedro.oliveira@empresa.com",
    status: "ativo",
    vinculo: {
      departamentoId: "1",
      departamentoNome: "TI - Tecnologia da Informação",
      cargoId: "3",
      cargoNome: "Analista de TI",
      dataInicio: "2024-02-10",
    },
  },

  {
    id: "4",
    nome: "Ana Costa",
    email: "ana.costa@empresa.com",
    status: "ativo",
    vinculo: {
      departamentoId: "5",
      departamentoNome: "Marketing",
      cargoId: "4",
      cargoNome: "Designer",
      dataInicio: "2024-03-01",
    },
  },

  {
    id: "5",
    nome: "Carlos Mendes",
    email: "carlos.mendes@empresa.com",
    status: "ativo",
    vinculo: {
      departamentoId: "3",
      departamentoNome: "Financeiro",
      cargoId: "5",
      cargoNome: "Contador",
      dataInicio: "2023-09-15",
    },
  },

  {
    id: "6",
    nome: "Juliana Rodrigues",
    email: "juliana.rodrigues@empresa.com",
    status: "ativo",
    // vinculo: {
    //   departamentoId: "1",
    //   departamentoNome: "TI - Tecnologia da Informação",
    //   cargoId: "1",
    //   cargoNome: "2024-01-15",
    //   dataInicio: "2024-01-15",
    // },
  },

  {
    id: "7",
    nome: "Roberto Alves",
    email: "roberto.alves@empresa.com",
    status: "inativo",
    // vinculo: {
    //   departamentoId: "1",
    //   departamentoNome: "TI - Tecnologia da Informação",
    //   cargoId: "1",
    //   cargoNome: "2024-01-15",
    //   dataInicio: "2024-01-15",
    // },
  },
];
