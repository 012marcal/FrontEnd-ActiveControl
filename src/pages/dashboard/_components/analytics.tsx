import { useAtivosQuery } from "../../../hooks/useAtivos";
import { StatCard } from "./stats-card";
import ArrowOutwardIcon from "@mui/icons-material/ArrowOutward";

export function Stats() {
  const {
    data: ativos = [],
    isLoading: loadingAtivos,
    error,
  } = useAtivosQuery();

  const ativosBom = ativos.filter((ativos) => ativos.statusAtivo === 1).length;

  return (
    <div className="grid gap-6 grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 mb-6">
      <StatCard
        title="Ativos Geral"
        description="Ativos"
        icon={
          <ArrowOutwardIcon className="w-8 h-8 text-green-800 bg-white rounded-full" />
        }
        value={ativos.length}
        percent={100}
      />

      <StatCard
        title="Ativos Bom"
        description="Ativos"
        icon={
          <ArrowOutwardIcon className="w-8 h-8 text-green-800 bg-white rounded-full" />
        }
        value={ativosBom}
        percent={100}
      />

      <StatCard
        title="Manutenção"
        description="Ativos"
        icon={
          <ArrowOutwardIcon className="w-8 h-8 text-green-800 bg-white rounded-full" />
        }
        value={0}
        percent={0}
      />
    </div>
  );
}
