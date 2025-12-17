import { useForm } from "react-hook-form";
import { formatCNPJ, formatTelefone, UFs } from "../../../utils/format";

import { empresaSchema, type EmpresaFormData } from "../../../schemas/empresa";
import { zodResolver } from "@hookform/resolvers/zod";

import { useCreateEmpresa } from "../../../hooks/useEmpresas";
import { getApiErrorMessage } from "../../../utils/error";
import { useEffect } from "react";
import SelectItem from "../../../components/SelectItem";

type EmpresaFormProps = {
  notify: (msg: string, severity: "success" | "error") => void;
  onSuccessClose: () => void;
  setIsLoading: (value: boolean) => void;
  setResetForm: (resetFn: () => void) => void;
};

export default function EmpresaForm({
  onSuccessClose,
  notify,
  setIsLoading,
  setResetForm,
}: EmpresaFormProps) {
  const createEmpresa = useCreateEmpresa();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<EmpresaFormData>({
    resolver: zodResolver(empresaSchema),
    defaultValues: {
      ufEmpresa: "",
    },
  });

  useEffect(() => {
    setResetForm(() => reset);
  }, [reset, setResetForm]);

  const onSubmit = async (data: EmpresaFormData) => {
    setIsLoading(true);

    try {
      await createEmpresa.mutateAsync({
        ...data,
        cnpj: data.cnpj.replace(/\D/g, ""),
        telContato: data.telContato.replace(/\D/g, ""),
      });

      notify("Empresa cadastrada com sucesso!", "success");

      reset();

      onSuccessClose();
    } catch (error: any) {
      notify(
        getApiErrorMessage(error, "Não foi possível cadastrar a empresa."),
        "error"
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <form
      id="form-dialog"
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2 md:col-span-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="razaoSocial"
          >
            Razão Social *
          </label>
          <input
            id="razaoSocial"
            type="text"
            placeholder="Razão Social"
            autoFocus
            {...register("razaoSocial")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.razaoSocial && (
            <p className="text-sm text-red-700">{errors.razaoSocial.message}</p>
          )}
        </div>

        <div className="space-y-2 md:col-span-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="nomeFantasia"
          >
            Nome Fantasia *
          </label>
          <input
            id="nomeFantasia"
            type="text"
            placeholder="Nome Fantasia"
            {...register("nomeFantasia")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.nomeFantasia && (
            <p className="text-sm text-red-700">
              {errors.nomeFantasia.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm leading-none font-medium " htmlFor="cnpj">
            CNPJ *
          </label>
          <input
            id="cnpj"
            type="text"
            inputMode="numeric"
            placeholder="00.000.000/0000-00"
            maxLength={18}
            {...register("cnpj")}
            // value={formatCNPJ(cnpj)}
            onChange={(e) => {
              e.target.value = formatCNPJ(e.target.value);
            }}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.cnpj && (
            <p className="text-sm text-red-700">{errors.cnpj.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label className="text-sm leading-none font-medium " htmlFor="email">
            Email *
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="empresa@example.com"
            {...register("email")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.email && (
            <p className="text-sm text-red-700">{errors.email.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="telContato"
          >
            Telefone de Contato *
          </label>
          <input
            id="telContato"
            type="text"
            placeholder="Telefone"
            maxLength={15}
            {...register("telContato")}
            onChange={(e) => {
              e.target.value = formatTelefone(e.target.value);
            }}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.telContato && (
            <p className="text-sm text-red-700">{errors.telContato.message}</p>
          )}
        </div>

        <div className="space-y-2 md:col-span-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="enderecoEmpresa"
          >
            Endereço *
          </label>
          <input
            id="enderecoEmpresa"
            type="text"
            placeholder="RUA TAL, 123"
            {...register("enderecoEmpresa")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.enderecoEmpresa && (
            <p className="text-sm text-red-700">
              {errors.enderecoEmpresa.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="cidadeEmpresa"
          >
            Cidade *
          </label>
          <input
            id="cidadeEmpresa"
            type="text"
            placeholder="São Paulo"
            {...register("cidadeEmpresa")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.cidadeEmpresa && (
            <p className="text-sm text-red-700">
              {errors.cidadeEmpresa.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="ufEmpresa"
          >
            UF *
          </label>

          <SelectItem
            name="ufEmpresa"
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

          {errors.ufEmpresa && (
            <p className="text-sm text-red-700 mt-1">
              {errors.ufEmpresa.message}
            </p>
          )}
        </div>

        {/* <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="ufEmpresa"
          >
            UF *
          </label>
          <select
            id="ufEmpresa"
            {...register("ufEmpresa")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          >
            <option value="" disabled hidden>
              Selecione o estado
            </option>

            {UFs.map((uf) => (
              <option key={uf} value={uf}>
                {uf}
              </option>
            ))}
          </select>

          {errors.ufEmpresa && (
            <p className="text-sm text-red-700">{errors.ufEmpresa.message}</p>
          )}
        </div> */}
      </div>

      {/* <Divider
        className="pt-4 overflow-hidden"
        sx={{
          width: "100%",
        }}
      /> */}
      {/* <div className="flex flex-col sm:flex-row sm:justify-around items-center gap-3 mt-5 pt-4">
        <button
          type="button"
          onClick={() => reset()}
          disabled={createEmpresa.isPending}
          className="w-full cursor-pointer rounded-lg border border-gray-300 px-4 py-1.5 text-sm font-semibold text-gray-700 hover:bg-zinc-200"
        >
          Limpar
        </button>

        <button
          type="button"
          onClick={() => onSuccess()}
          disabled={createEmpresa.isPending}
          className="w-full cursor-pointer rounded-lg border border-gray-300 px-4 py-1.5 text-sm font-semibold text-gray-700 hover:bg-zinc-200"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={createEmpresa.isPending}
          className="w-full disabled:opacity-50 cursor-pointer rounded-lg bg-black px-2 py-1.5 text-sm font-semibold text-white hover:bg-zinc-400 hover:text-black focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {createEmpresa.isPending ? "Salvando..." : "Salvar Empresa"}
        </button>
      </div> */}
      {/* <NotificationApi
        message={snack.message}
        open={snack.open}
        setOpen={(value: any) => setSnack({ ...snack, open: value })}
        severity={snack.severity}
      /> */}
    </form>
  );
}
