import type { Ativo } from "../../../types";
import AtribForm from "./atribForm";
import DesalocaForm from "./desalocaForm";
import DialogBase from "./DialogBase";
import InfoAtivo from "./infoAtivo";

type Mode =
  | "criar"
  | "editar"
  | "remover"
  | "desalocar"
  | "atribuir"
  | "deletar";

export default function TableDialog({
  open,
  onClose,
  ativo,
  mode,
  onSubmit,
  isSubmitting,
}: {
  open: boolean;
  onClose: () => void;
  ativo: Ativo;
  mode: Mode;
  onSubmit: (data: any) => Promise<void> | void;
  isSubmitting?: boolean;
}) {
  return (
    <DialogBase
      open={open}
      onClose={onClose}
      title={
        mode === "desalocar"
          ? "Desalocar Ativo"
          : mode === "editar"
          ? "Editar Responsável"
          : "Atribuir Responsável"
      }
    >
      <InfoAtivo ativo={ativo} />
      {mode === "desalocar" ? (
        <DesalocaForm
          ativo={ativo}
          onSubmit={onSubmit}
          isSubmitting={!!isSubmitting}
          onCancel={onClose}
        />
      ) : (
        <AtribForm
          ativo={ativo}
          onSubmit={onSubmit}
          isSubmitting={!!isSubmitting}
          onCancel={onClose}
        />
      )}
    </DialogBase>
  );
}
