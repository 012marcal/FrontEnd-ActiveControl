import type { Ativo } from "../types/TypesAssetsManagement";



export const initialAtivos: Ativo[] = [
  {
    id: "1",
    codigo: "NB-001",
    nome: "Notebook Dell Latitude 5420",
    categoria: "Informática",
    status: "em-uso",
    responsavel: {
      tipo: "usuario",
      id: "1",
      nome: "João Silva",
      dataInicial: "2024-01-15",
    },
  },

  {
    id: "2",
    codigo: "MN-002",
    nome: "Monitor Samsung 27",
    categoria: "Informática",
    status: "em-uso",
    responsavel: {
      tipo: "departamento",
      id: "1",
      nome: "TI- Tecnologia da Informação",
      dataInicial: "2024-02-01",
    },
  },

  {
    id: "3",
    codigo: "CD-003",
    nome: "Cadeira Ergonômica Presidente",
    categoria: "Mobiliário",
    status: "disponivel",
  },

  {
    id: "4",
    codigo: "MS-004",
    nome: "Mesa Executiva 1,60m",
    categoria: "Mobiliário",
    status: "em-uso",
    responsavel: {
      tipo: "departamento",
      id: "3",
      nome: "Financeiro",
      dataInicial: "2024-01-10",
    },
  },

  {
    id: "5",
    codigo: "IM-005",
    nome: "Impressora HP LaserJet",
    categoria: "Informática",
    status: "em-uso",
    responsavel: {
      tipo: "departamento",
      id: "2",
      nome: "RH - Recursos Humanos",
      dataInicial: "2023-12-20",
    },
  },

  {
    id: "6",
    codigo: "AC-006",
    nome: "Ar Condicionado 12.000 BTUs",
    categoria: "Climatização",
    status: "manutencao",
  },

  {
    id: "7",
    codigo: "SM-007",
    nome: "Smartphone Samsung Galaxy",
    categoria: "Telefonia",
    status: "em-uso",
    responsavel: {
      tipo: "usuario",
      id: "2",
      nome: "Maria Santos",
      dataInicial: "2024-03-01",
    },
  },

  {
    id: "8",
    codigo: "PJ-008",
    nome: "Projetor Epson PowerLite",
    categoria: "Audiovisual",
    status: "disponivel",
  },
];
