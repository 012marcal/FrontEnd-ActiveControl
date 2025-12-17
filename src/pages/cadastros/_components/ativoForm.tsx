import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { getApiErrorMessage } from "../../../utils/error";
import { useCreateAtivo } from "../../../hooks/useAtivos";
import { ativoSchema, type AtivoFormData } from "../../../schemas/ativo";
import { useCategoriasAtivoQuery } from "../../../hooks/useCategoriasAtivo";
import { useModelosAtivoQuery } from "../../../hooks/useModelosAtivo";
import FormControl from "@mui/material/FormControl";
import SelectItem from "../../../components/SelectItem";

type AtivoFormProps = {
  notify: (msg: string, severity: "success" | "error") => void;
  onSuccessClose: () => void;
  setIsLoading: (value: boolean) => void;
  setResetForm: (resetFn: () => void) => void;
};

export default function AtivoForm({
  onSuccessClose,
  notify,
  setIsLoading,
  setResetForm,
}: AtivoFormProps) {
  const createAtivo = useCreateAtivo();

  const {
    data: categoriaAtivo,
    isPending: isLoadingCategoriaAtivo,
    error: isErrorCategoriaAtivo,
  } = useCategoriasAtivoQuery();

  const {
    data: modeloAtivo,
    isPending: isLoadingModeloAtivo,
    error: isErrorModeloAtivo,
  } = useModelosAtivoQuery();

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<AtivoFormData>({
    resolver: zodResolver(ativoSchema),
    defaultValues: {
      categoriaAtivoId: null,
      modeloAtivoId: null,
    },
  });

  useEffect(() => {
    setResetForm(() => reset);
  }, [reset, setResetForm]);

  const onSubmit = async (data: AtivoFormData) => {
    setIsLoading(true);

    try {
      await createAtivo.mutateAsync({
        ...data,
        statusAtivo: 1,
        dataAquisicao: new Date(data.dataAquisicao).toISOString(),
      });

      notify("Ativo cadastrado com sucesso!", "success");

      reset();

      onSuccessClose();
    } catch (error: any) {
      notify(
        getApiErrorMessage(error, "Não foi possível cadastrar o ativo."),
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
            htmlFor="ativoNome"
          >
            Nome do Ativo *
          </label>
          <input
            id="ativoNome"
            type="text"
            placeholder="Ex: Notebook Dell Corporativo"
            autoFocus
            {...register("ativoNome")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.ativoNome && (
            <p className="text-sm text-red-700">{errors.ativoNome.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="numPatrimonio"
          >
            Número do Patrimônio *
          </label>
          <input
            id="numPatrimonio"
            type="text"
            placeholder="Ex: PAT-2024-0001"
            {...register("numPatrimonio")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.numPatrimonio && (
            <p className="text-sm text-red-700">
              {errors.numPatrimonio.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="numSerie"
          >
            Número de Série *
          </label>
          <input
            id="numSerie"
            type="text"
            placeholder="Ex: SN123456789"
            {...register("numSerie")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.numSerie && (
            <p className="text-sm text-red-700">{errors.numSerie.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium"
            // id={`${name}-label`}
            htmlFor="categoriaAtivoId"
          >
            Categoria *
          </label>

          <SelectItem
            name="categoriaAtivoId"
            label="Categoria *"
            placeholder="Selecione a categoria"
            emptyMessage="Nenhuma categoria cadastrada"
            control={control}
            errors={errors}
            options={categoriaAtivo}
            getOptionLabel={(categoria) => categoria.nomeCategoria}
            getOptionValue={(categoria) => Number(categoria.id)}
            // getOptionIcon={() => <BuildingIcon />}
            // ou icon={<BuildingIcon />}
          />

          {errors.categoriaAtivoId && (
            <p className="text-sm text-red-700 mt-2">
              {errors.categoriaAtivoId.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium"
            // id={`${name}-label`}
            htmlFor="modeloAtivoId"
          >
            Modelo *
          </label>

          <SelectItem
            name="modeloAtivoId"
            label="Modelo *"
            placeholder="Selecione o modelo"
            emptyMessage="Nenhum modelo cadastrado"
            control={control}
            errors={errors}
            options={modeloAtivo}
            getOptionLabel={(modelo) => modelo.nome}
            getOptionValue={(modelo) => Number(modelo.id)}
            // getOptionIcon={() => <BuildingIcon />}
            // ou icon={<BuildingIcon />}
          />

          {errors.modeloAtivoId && (
            <p className="text-sm text-red-700 mt-2">
              {errors.modeloAtivoId.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="valorAquisicao"
          >
            Valor de Aquisição (R$) *
          </label>
          {/* <Controller
            name="valorAquisicao"
            control={control}
            render={({ field }) => (
              <input
                type="number"
                step="0.01"
                min="0"
                placeholder="0.00"
                {...field}
                value={field.value ?? ""} // garante que o input nunca seja undefined
                onChange={(e) => field.onChange(e.target.value)}
                className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
              />
            )}
          />

          {errors.valorAquisicao && (
            <p className="text-sm text-red-700">
              {errors.valorAquisicao.message}
            </p>
          )} */}

          <input
            id="valorAquisicao"
            type="number"
            step="0.01"
            min="0"
            placeholder="0.00"
            {...register("valorAquisicao", {
              valueAsNumber: true,
            })}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.valorAquisicao && (
            <p className="text-sm text-red-700">
              {errors.valorAquisicao.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="dataAquisicao"
          >
            Data de Aquisição *
          </label>
          <input
            id="dataAquisicao"
            type="date"
            // placeholder="Data de Aquisição"

            {...register("dataAquisicao")}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.dataAquisicao && (
            <p className="text-sm text-red-700">
              {errors.dataAquisicao.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="vidaUtilEstimadaAnos"
          >
            Vida Útil Estimada (anos) *
          </label>
          <input
            id="vidaUtilEstimadaAnos"
            type="number"
            min="1"
            max="99"
            placeholder="Ex: 5"
            {...register("vidaUtilEstimadaAnos", { valueAsNumber: true })}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.vidaUtilEstimadaAnos && (
            <p className="text-sm text-red-700">
              {errors.vidaUtilEstimadaAnos.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <label
            className="text-sm leading-none font-medium "
            htmlFor="taxaDepreciacaoAnual"
          >
            Taxa de Depreciação Anual (%) *
          </label>
          <input
            id="taxaDepreciacaoAnual"
            type="number"
            step="0.01"
            min="0"
            max="100"
            placeholder="Ex: 20.00"
            {...register("taxaDepreciacaoAnual", { valueAsNumber: true })}
            className="w-full rounded-lg bg-gray-200/50 px-3 py-2 mt-1 text-sm outline-none border border-transparent focus:border-zinc-400 ring-0 focus:ring-3 focus:ring-zinc-900/25 transition-[box-shadow,ring-offset,ring-color] duration-300 ease-in-out"
          />

          {errors.taxaDepreciacaoAnual && (
            <p className="text-sm text-red-700">
              {errors.taxaDepreciacaoAnual.message}
            </p>
          )}
        </div>

        <div className="space-y-2 md:col-span-2">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
            <p className="text-sm text-blue-800">
              <strong>Status:</strong> Disponível (padrão para novos ativos)
            </p>
          </div>
        </div>
      </div>
    </form>
  );
}
