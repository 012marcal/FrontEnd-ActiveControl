import { createContext, useContext, useState } from "react";

type Empresa = {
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

type Departamento = {
  id: number;
  nome: string;
  empresaId: number;
  enderecoSetor: string;
  cidadeSetor: string;
  ufSetor: string;
  cep: string;
  localizacaoInterna: string;
};

type Usuario = {
  id: number;
  nomeCompleto: string;
  cpf: string;
  email: string;
  senha: string;
  role: number;
};

type Cargo = {
  id: number;
  descricao: string;
  cbo: string;
};

type Ativo = {
  id: number;
  ativoNome: string;
  numPatrimonio: string;
  numSerie: string;
  valorAquisicao: number;
  dataAquisicao: string;
  statusAtivo: number;
  modeloAtivoId: number;
  categoriaAtivoId: number;
  vidaUtilEstimadaAnos: number;
  taxaDepreciacaoAnual: number;
};

type ModeloAtivo = {
  id: number;
  nome: string;
  fabricante: string;
  especificacoes: string;
};

type CategoriaAtivo = {
  id: number;
  nome: string;
};

type DataContextType = {
  empresas: Empresa[];
  departamentos: Departamento[];
  usuarios: Usuario[];
  cargos: Cargo[];
  ativos: Ativo[];
  modelosAtivo: ModeloAtivo[];
  categoriasAtivo: CategoriaAtivo[];
  addEmpresa: (empresa: Omit<Empresa, "id">) => void;
  addDepartamento: (departamento: Omit<Departamento, "id">) => void;
  addUsuario: (usuario: Omit<Usuario, "id">) => void;
  addCargo: (cargo: Omit<Cargo, "id">) => void;
  addAtivo: (ativo: Omit<Ativo, "id">) => void;
  addModeloAtivo: (modelo: Omit<ModeloAtivo, "id">) => void;
};

export const DataContext = createContext<DataContextType | undefined>(
  undefined
);

export const DataProvider = ({ children }: any) => {
  const [empresas, setEmpresas] = useState<Empresa[]>([
    {
      id: 1,
      razaoSocial: "TECH SOLUTIONS BRASIL LTDA",
      nomeFantasia: "Tech Solutions",
      cnpj: "12345678000190",
      email: "contato@techsolutions.com.br",
      telContato: "11987654321",
      enderecoEmpresa: "Av. Paulista, 1000",
      cidadeEmpresa: "São Paulo",
      ufEmpresa: "SP",
    },
    {
      id: 2,
      razaoSocial: "INOVAÇÃO DIGITAL COMERCIO E SERVICOS LTDA",
      nomeFantasia: "Inovação Digital",
      cnpj: "98765432000123",
      email: "contato@inovacaodigital.com.br",
      telContato: "11912345678",
      enderecoEmpresa: "Rua dos Três Irmãos, 500",
      cidadeEmpresa: "São Paulo",
      ufEmpresa: "SP",
    },
    {
      id: 3,
      razaoSocial: "CONSULTING GROUP BRASIL LTDA",
      nomeFantasia: "Consulting Group",
      cnpj: "11223344000155",
      email: "info@consultinggroup.com.br",
      telContato: "21987654321",
      enderecoEmpresa: "Av. Rio Branco, 300",
      cidadeEmpresa: "Rio de Janeiro",
      ufEmpresa: "RJ",
    },
  ]);
  const [departamentos, setDepartamentos] = useState<Departamento[]>([]);
  const [usuarios, setUsuarios] = useState<Usuario[]>([]);
  const [cargos, setCargos] = useState<Cargo[]>([]);
  const [ativos, setAtivos] = useState<Ativo[]>([]);

  // Dados mock para modelos e categorias
  const [modelosAtivo, setModelosAtivo] = useState<ModeloAtivo[]>([
    {
      id: 1,
      nome: "Dell Latitude 5420",
      fabricante: "Dell",
      especificacoes: "Processador Intel Core i5, 8GB RAM, 256GB SSD",
    },
    {
      id: 2,
      nome: "HP EliteBook 840",
      fabricante: "HP",
      especificacoes: "Processador Intel Core i5, 8GB RAM, 256GB SSD",
    },
    {
      id: 3,
      nome: "Lenovo ThinkPad T14",
      fabricante: "Lenovo",
      especificacoes: "Processador Intel Core i5, 8GB RAM, 256GB SSD",
    },
    {
      id: 4,
      nome: 'MacBook Pro 14"',
      fabricante: "Apple",
      especificacoes: "Processador M1 Pro, 16GB RAM, 512GB SSD",
    },
    {
      id: 5,
      nome: 'Monitor LG 27"',
      fabricante: "LG",
      especificacoes: "Resolução 2560x1440, 1ms",
    },
  ]);

  const [categoriasAtivo] = useState<CategoriaAtivo[]>([
    { id: 1, nome: "Notebook" },
    { id: 2, nome: "Desktop" },
    { id: 3, nome: "Monitor" },
    { id: 4, nome: "Impressora" },
    { id: 5, nome: "Periféricos" },
  ]);

  const addEmpresa = (empresa: Omit<Empresa, "id">) => {
    const newEmpresa = {
      ...empresa,
      id: Date.now(),
    };
    setEmpresas((prev) => [...prev, newEmpresa]);
  };

  const addDepartamento = (departamento: Omit<Departamento, "id">) => {
    const newDepartamento = {
      ...departamento,
      id: Date.now(),
    };
    setDepartamentos((prev) => [...prev, newDepartamento]);
  };

  const addUsuario = (usuario: Omit<Usuario, "id">) => {
    const newUsuario = {
      ...usuario,
      id: Date.now(),
    };
    setUsuarios((prev) => [...prev, newUsuario]);
  };

  const addCargo = (cargo: Omit<Cargo, "id">) => {
    const newCargo = {
      ...cargo,
      id: Date.now(),
    };
    setCargos((prev) => [...prev, newCargo]);
  };

  const addAtivo = (ativo: Omit<Ativo, "id">) => {
    const newAtivo = {
      ...ativo,
      id: Date.now(),
    };
    setAtivos((prev) => [...prev, newAtivo]);
  };

  const addModeloAtivo = (modelo: Omit<ModeloAtivo, "id">) => {
    const newModelo = {
      ...modelo,
      id: Date.now(),
    };
    setModelosAtivo((prev) => [...prev, newModelo]);
  };

  return (
    <DataContext.Provider
      value={{
        empresas,
        departamentos,
        usuarios,
        cargos,
        ativos,
        modelosAtivo,
        categoriasAtivo,
        addEmpresa,
        addDepartamento,
        addUsuario,
        addCargo,
        addAtivo,
        addModeloAtivo,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = (): DataContextType => {
  const contextoData = useContext(DataContext);

  if (contextoData === undefined) {
    throw new Error("useData deve estar dentro do DataProvider");
  }

  return contextoData;
};
