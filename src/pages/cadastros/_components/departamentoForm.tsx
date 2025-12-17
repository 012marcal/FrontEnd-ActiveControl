import { useForm } from "react-hook-form";
import { formatCEP, UFs } from "../../../utils/format";

import {
  departamentoSchema,
  type DepartamentoFormData,
} from "../../../schemas/departamento";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { useEmpresasQuery } from "../../../hooks/useEmpresas";
import { getApiErrorMessage } from "../../../utils/error";
import { useCreateDepartamento } from "../../../hooks/useDepartamentos";
import SelectItem from "../../../components/SelectItem";

// type PropsForm = {
//   onSubmitData: (data: DepartamentoFormData) => Promise<void> | void;
// };

type DepartamentoFormProps = {
  notify: (msg: string, severity: "success" | "error") => void;
  onSuccessClose: () => void;
  setIsLoading: (value: boolean) => void;
  setResetForm: (resetFn: () => void) => void;
};

export default function DepartamentoForm({
  onSuccessClose,
  notify,
  setIsLoading,
  setResetForm,
}: DepartamentoFormProps) {
  const createDepartamento = useCreateDepartamento();

  const { data: empresas, isPending, error } = useEmpresasQuery();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<DepartamentoFormData>({
    resolver: zodResolver(departamentoSchema),
    defaultValues: {
      ufSetor: null, // garante que inicialmente não há valor selecionado
      empresaId: null,
    },
  });

  useEffect(() => {
    setResetForm(() => reset);
  }, [reset, setResetForm]);

  const onSubmit = async (data: DepartamentoFormData) => {
    setIsLoading(true);

    // const create = { ...data, cep: data.cep.replace(/\D/g, "") };

    // console.log(create, "Departamento");

    try {
      await createDepartamento.mutateAsync({
        ...data,
        cep: data.cep.replace(/\D/g, ""),
      });

      notify("Departamento cadastrado com sucesso!", "success");

      reset();

      onSuccessClose();
    } catch (error: any) {
      notify(
        getApiErrorMessage(error, "Não foi possível cadastrar o departamento."),
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  // if (isPending) {
  //   // Podemos retornar um spinner ou texto de carregando enquanto verifica o auth
  //   return <div>Carregando…</div>;
  // }

  // const message = getApiErrorMessage(
  //   error,
  //   "Não foi possível buscar empresas."
  // );

  // console.log(message);

  return (
    <form
      id="form-dialog"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2 md:col-span-2">
          <label className="text-sm leading-none font-medium " htmlFor="nome">
            Nome do Departamento *
          </label>
          <input
            id="nome"
            type="text"
            placeholder="Nome do departamento"
            autoFocus
            {...register("nome")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.nome && (
            <p className="text-sm text-red-700">{errors.nome.message}</p>
          )}
        </div>

        <div className="space-y-2 md:col-span-2 ">
          <label
            className="text-sm leading-none font-medium"
            htmlFor="empresaId-name"
          >
            Empresa *
          </label>

          <SelectItem
            name="empresaId"
            label="Empresa"
            placeholder="Selecione a empresa"
            control={control}
            errors={errors}
            options={empresas}
            getOptionLabel={(empresa) => empresa.nomeFantasia}
            getOptionValue={(empresa) => Number(empresa.id)}
            // getOptionIcon={() => <BuildingIcon />}
            // ou icon={<BuildingIcon />}
          />

          {errors.empresaId && (
            <p className="text-sm text-red-700 mt-1">
              {errors.empresaId.message}
            </p>
          )}
        </div>

        <div className="space-y-2 md:col-span-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="enderecoSetor"
          >
            Endereço do Departamento *
          </label>
          <input
            id="enderecoSetor"
            type="text"
            placeholder="Endereço do Departamento"
            {...register("enderecoSetor")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.enderecoSetor && (
            <p className="text-sm text-red-700">
              {errors.enderecoSetor.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="cidadeSetor"
          >
            Cidade *
          </label>
          <input
            id="cidadeSetor"
            type="text"
            placeholder="São Paulo"
            {...register("cidadeSetor")}
            // value={formatCNPJ(cnpj)}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.cidadeSetor && (
            <p className="text-sm text-red-700">{errors.cidadeSetor.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm leading-none font-medium" htmlFor="ufSetor">
            UF *
          </label>

          <SelectItem
            name="ufSetor"
            label="UF *"
            placeholder="Selecione o estado"
            emptyMessage="Nenhum UF cadastrado"
            control={control}
            errors={errors}
            options={UFs}
            getOptionLabel={(UFs) => UFs}
            getOptionValue={(UFs) => String(UFs)}
            // getOptionIcon={() => <BuildingIcon />}
            // ou icon={<BuildingIcon />}
          />

          {errors.ufSetor && (
            <p className="text-sm text-red-700 mt-1">
              {errors.ufSetor.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm leading-none font-medium " htmlFor="cep">
            CEP *
          </label>
          <input
            id="cep"
            type="text"
            placeholder="00000-000"
            maxLength={9}
            {...register("cep")}
            onChange={(e) => {
              e.target.value = formatCEP(e.target.value);
            }}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />
          {errors.cep && (
            <p className="text-sm text-red-700">{errors.cep.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="localizacaoInterna"
          >
            Localização Interna
          </label>
          <input
            id="localizacaoInterna"
            type="text"
            placeholder="Prédio A - 8 andar"
            maxLength={15}
            {...register("localizacaoInterna")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.localizacaoInterna && (
            <p className="text-sm text-red-700">
              {errors.localizacaoInterna.message}
            </p>
          )}
        </div>
      </div>
    </form>
  );
}
