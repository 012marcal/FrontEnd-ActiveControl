import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import DialogActions from "@mui/material/DialogActions";

import { useEffect } from "react";
import { Controller, useForm } from "react-hook-form";

import { RadioGroup } from "@mui/material";

import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";

import PersonIcon from "@mui/icons-material/Person";
import CorporateFareIcon from "@mui/icons-material/CorporateFare";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import ComputerIcon from "@mui/icons-material/Computer";

import { styled } from "@mui/material/styles";
import NotificationApi from "../../../../../components/notificationApi";
import { useDialogButtons } from "../../../../../hooks/useDialogButtons";

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  "& .MuiDialogContent-root": {
    padding: theme.spacing(2),
    width: "520px",
  },
  // "& .MuiDialogActions-root": {
  //   padding: theme.spacing(1),
  // },
}));

type DialogFormProps = {
  title?: string;
  mode: any;
  open: boolean;
  onClose: () => void;
  isLoading: boolean;
  resetForm: (() => void) | null;
  // submitLabel?: string;
  // renderForm: any;
  snack: {
    open: boolean;
    message: string;
    severity: "success" | "error" | "info" | "warning";
  };
  setSnack: (value: any) => void;
  children: React.ReactNode;
};

export default function DialogBase({
  open,
  onClose,
  title,
  children,
  isLoading,
  resetForm,
  snack,
  setSnack,
  mode,
}: DialogFormProps) {
  const { submitLabel, submitColor, secondaryLabel, secondaryAction } =
    useDialogButtons(mode, isLoading);

  return (
    <div>
      <BootstrapDialog open={open} onClose={onClose}>
        <DialogTitle sx={{ m: 0, p: 2 }}>
          <div className="text-lg leading-none font-semibold">{title}</div>
          <IconButton
            aria-label="close"
            onClick={onClose}
            sx={(theme) => ({
              position: "absolute",
              right: 8,
              top: 8,
              color: theme.palette.grey[500],
            })}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>{children}</DialogContent>

        <DialogActions
          // sx={{
          //   display: "flex",
          //   alignItems: "center",
          //   justifyContent: "space-between",
          //   gap: 3,
          //   mt: 5,
          //   pt: 4,
          // }}
          className="flex flex-col sm:flex-row sm:justify-around items-center gap-3 mt-2"
        >
          <button
            type="button"
            disabled={isLoading}
            className="w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 rounded-md font-medium border border-gray-300 px-4 py-2 text-sm hover:bg-zinc-200"
            onClick={() => {
              if (secondaryAction === "reset") resetForm?.();
              else onClose();
            }}
          >
            {secondaryLabel}
          </button>

          <button
            type="submit"
            form="form-dialog"
            disabled={isLoading}
            className={`w-full cursor-pointer disabled:cursor-not-allowed disabled:opacity-50 rounded-md font-medium px-4 py-2  ${submitColor}`}
          >
            {submitLabel}
          </button>
        </DialogActions>
      </BootstrapDialog>

      <NotificationApi
        message={snack.message}
        open={snack.open}
        setOpen={(value: any) => setSnack({ ...snack, open: value })}
        severity={snack.severity}
      />
    </div>
  );
}
