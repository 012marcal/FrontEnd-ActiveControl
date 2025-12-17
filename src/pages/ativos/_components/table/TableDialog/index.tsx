import { useDialogButtons } from "../../../../../hooks/useDialogButtons";
import type { Ativo, Mode } from "../../../../../types";
import AtribForm from "./atribForm";
import DesalocaForm from "./desalocaForm";
import DialogBase from "./DialogBase";
import EditForm from "./editForm";
import InfoAtivo from "./infoAtivo";

// type Mode =
//   | "criar"
//   | "editar"
//   | "remover"
//   | "desalocar"
//   | "atribuir"
//   | "deletar";

export default function TableDialog({
  open,
  onClose,
  ativo,
  mode,
  // onSubmit,
  isLoading,
  notify,

  setIsLoading,
  setResetForm,
  snack,
  setSnack,
  resetForm,
}: {
  open: boolean;
  onClose: () => void;
  ativo: Ativo;
  mode: Mode;
  // onSubmit: (data: any) => Promise<void> | void;
  isSubmitting?: boolean;
  isLoading: any;
  notify: any;

  setIsLoading: any;
  setResetForm: any;

  snack: any;
  setSnack: any;
  resetForm: any;
}) {
  return (
    <DialogBase
      open={open}
      onClose={onClose}
      isLoading={isLoading}
      resetForm={resetForm}
      snack={snack}
      setSnack={setSnack}
      mode={mode}
      // label={
      //   mode === "desalocar"
      //     ? "Desalocar Ativo"
      //     : mode === "editar"
      //     ? "Editar Atribuição"
      //     : "Atribuir Ativo"
      // }
      title={
        mode === "desalocar"
          ? "Desalocar Ativo"
          : mode === "editar"
          ? "Editar Atribuição"
          : "Atribuir Ativo"
      }
    >
      {/* <InfoAtivo ativo={ativo} /> */}
      <InfoAtivo ativo={ativo} mode={mode} />

      {mode === "desalocar" ? (
        <DesalocaForm
          ativo={ativo}
          onSuccessClose={onClose}
          notify={notify}
          setIsLoading={setIsLoading}
          setResetForm={setResetForm}
        />
      ) : mode === "editar" ? (
        <EditForm
          ativo={ativo}
          onSuccessClose={onClose}
          notify={notify}
          setIsLoading={setIsLoading}
          setResetForm={setResetForm}
        />
      ) : (
        <AtribForm
          ativo={ativo}
          onSuccessClose={onClose}
          notify={notify}
          setIsLoading={setIsLoading}
          setResetForm={setResetForm}
        />
      )}
    </DialogBase>
  );
}
