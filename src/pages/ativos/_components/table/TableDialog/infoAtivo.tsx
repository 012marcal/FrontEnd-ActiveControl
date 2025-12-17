import ComputerIcon from "@mui/icons-material/Computer";
import type { Ativo } from "../../../../../types";
import { formattedDate } from "../../../../../utils/format";
import PersonIcon from "@mui/icons-material/Person";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";

export default function InfoAtivo({
  ativo,
  mode,
}: {
  ativo: Ativo;
  mode?: any;
}) {
  return (
    <div>
      <div className="mb-5 p-3 bg-gray-50 rounded-lg">
        <div className="text-sm text-gray-700 mb-1">Ativo</div>
        <div className="flex items-center gap-2">
          <ComputerIcon
            className="w-4 h-4 text-gray-500"
            sx={{ fontSize: 16 }}
          />
          <span className="font-mono text-sm">{ativo?.numPatrimonio}</span>
          <span className="text-sm">- {ativo.ativoNome}</span>
        </div>
      </div>

      {mode === "desalocar" && (
        <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg mb-4">
          <div className="text-sm text-gray-500 mb-2">Responsável Atual</div>
          <div className="flex items-center gap-2 mb-2">
            {ativo?.responsavel?.tipo === "Usuario" ? (
              <PersonIcon
                className="w-4 h-4 text-blue-700"
                fontSize="small"
                sx={{
                  fontSize: 16,
                }}
              />
            ) : (
              <CorporateFareIcon
                className="w-4 h-4 text-purple-700"
                sx={{
                  fontSize: 16,
                }}
              />
            )}
            <div>
              <div className="text-sm">{ativo.responsavel?.nome}</div>
              <div className="text-xs text-gray-500">
                {ativo.responsavel?.tipo === "Usuario"
                  ? "Usuário"
                  : "Departamento"}
              </div>
            </div>
          </div>
          {/* <div className="flex items-center gap-1 text-xs text-gray-500">
            <CalendarTodayIcon
              className="w-4 h-4"
              sx={{
                fontSize: 12,
              }}
            />
            <span>
              Atribuído em {formattedDate(ativo?.responsavel?.dataInicial)}
            </span>
          </div> */}
        </div>
      )}
    </div>
  );
}
