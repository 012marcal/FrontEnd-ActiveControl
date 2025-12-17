export const formattedCurrency = (value: any) => {
  if (isNaN(value) || !value) return " ";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
};

export const formattedDate = (value: string) => {
  const date = new Date(value + "T00:00:00");
  return date.toLocaleDateString("pt-BR");
};

export const formatCNPJ = (cnpj: string) => {
  const numbers = cnpj.replace(/\D/g, "").slice(0, 14);
  return numbers
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d)/, "$1-$2");
};

export const formatCPF = (cpf: string) => {
  const numbers = cpf.replace(/\D/g, "");
  if (numbers.length <= 11) {
    return numbers
      .replace(/^(\d{3})(\d)/, "$1.$2")
      .replace(/^(\d{3})\.(\d{3})(\d)/, "$1.$2.$3")
      .replace(/\.(\d{3})(\d)/, ".$1-$2");
  }
  return cpf;
};

export const formatCBO = (cbo: string) => {
  const numbers = cbo.replace(/\D/g, "");
  if (numbers.length <= 6) {
    return numbers.replace(/^(\d{4})(\d)/, "$1-$2");
  }
  return cbo;
};

export const formatCEP = (value: string) => {
  const numbers = value.replace(/\D/g, "");
  if (numbers.length <= 8) {
    return numbers.replace(/^(\d{5})(\d)/, "$1-$2");
  }
  return value;
};

export const formatTelefone = (numero: string) => {
  const numbers = numero.replace(/\D/g, "").slice(0, 11);
  // if (numbers.length <= 10) {
  //   // telefones fixos (8 dígitos) ou móveis antigos (10 com DDD)
  //   return numbers
  //     .replace(/^(\d{0,2})(\d{0,4})(\d{0,4}).*/, (m, ddd, p1, p2) =>
  //       ddd ? `(${ddd}) ${p1}${p2 ? "-" + p2 : ""}` : `${p1}${p2 ? "-" + p2 : ""}`
  //     );
  // }
  // celulares (11 com DDD): (11) 9XXXX-XXXX
  return numbers.replace(/^(\d{2})(\d{5})(\d{4}).*/, "($1) $2-$3");
};

export const UFs = [
  "AC",
  "AL",
  "AP",
  "AM",
  "BA",
  "CE",
  "DF",
  "ES",
  "GO",
  "MA",
  "MT",
  "MS",
  "MG",
  "PA",
  "PB",
  "PR",
  "PE",
  "PI",
  "RJ",
  "RN",
  "RS",
  "RO",
  "RR",
  "SC",
  "SP",
  "SE",
  "TO",
];
