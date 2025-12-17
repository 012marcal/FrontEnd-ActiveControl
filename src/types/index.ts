export type Empresa = {
  id: number;
  razaoSocial: string;
  nomeFantasia: string;
  cnpj: string;
  email: string;
  telContato: string;
  enderecoEmpresa: string;
  cidadeEmpresa: string;
  ufEmpresa: string;
};

export type Departamento = {
  id: number;
  nome: string;
  empresaId: number | null;
  enderecoSetor: string;
  cidadeSetor: string;
  ufSetor: string | null;
  cep: string;
  localizacaoInterna?: string;
};

export type Usuario = {
  id: number;
  nomeCompleto: string;
  cpf: string;
  email: string;
  senha: string;
  role: number | null;
};

export type Cargo = {
  id: number;
  descricao: string;
  cbo: string;
};

export interface Ativo {
  id: number;
  ativoNome: string;
  numPatrimonio: string;
  numSerie?: string;
  valorAquisicao?: number;
  dataAquisicao?: string; // ISO
  statusAtivo: number | null; // 1: disponivel, 2: em-uso, 3: manutencao
  modeloAtivoId?: number | null;
  categoriaAtivoId?: number | null;
  vidaUtilEstimadaAnos?: number;
  taxaDepreciacaoAnual?: number;

  // front-only convenience field (opcional):
  responsavel?: {
    tipo: "Usuario" | "Departamento";
    id: number | string;
    nome: string;
    dataInicial: string;
  };

  categoria?: {
    id: number | string;
    nomeCategoria: string;
  };
}

export interface AtivoUsuarioDto {
  id?: number;
  ativoId: number;
  usuarioId: number;
  dataInicio: string; // ISO
  observacoes?: string | null;
  dataFim?: string | null;
}

export interface AtivoDepartamentoDto {
  id?: number;
  ativoId: number;
  departamentoId: number;
  dataInicio: string;
  observacoes?: string | null;
  dataFim?: string | null;
}

export type Mode =
  | "criar"
  | "editar"
  | "remover"
  | "desalocar"
  | "atribuir"
  | "deletar";

// export type Ativo = {
//   id: number;
//   ativoNome: string;
//   numPatrimonio: string;
//   numSerie: string;
//   valorAquisicao: number;
//   dataAquisicao: string;
//   statusAtivo: number;
//   modeloAtivoId: number | null;
//   categoriaAtivoId: number | null;
//   vidaUtilEstimadaAnos: number;
//   taxaDepreciacaoAnual: number;
// };

export type ModeloAtivo = {
  id: number;
  nome: string;
  fabricante: string;
  especificacoes: string;
};

export type CategoriaAtivo = {
  id: number;
  nomeCategoria: string;
};
