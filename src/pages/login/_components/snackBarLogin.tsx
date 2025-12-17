import * as React from "react";
import Button from "@mui/material/Button";
import Snackbar, { type SnackbarCloseReason } from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

// type Props = {
//   open: boolean;
//   setOpen: (v: boolean) => void;
//   message: string;
//   severity?: "error" | "success" | "info" | "warning";
//   autoHideDuration?: number;
// };

export default function SnackBarLogin({ message, open, setOpen }: any) {
  const handleClose = (
    event?: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };

  const action = (
    <div>
      {/* <Button color="secondary" size="small" onClick={handleClose}>
        UNDO
      </Button> */}
      <IconButton
        size="small"
        aria-label="close"
        color="inherit"
        onClick={handleClose}
      >
        <CloseIcon fontSize="small" />
      </IconButton>
    </div>
  );

  return (
    // <Snackbar
    //   open={open}
    //   autoHideDuration={8000}
    //   onClose={handleClose}
    //   action={action}
    //   anchorOrigin={{ vertical: "top", horizontal: "right" }}
    // >
    //   <Alert severity="error" variant="filled" onClose={handleClose}>
    //     {message}
    //   </Alert>
    // </Snackbar>

    <div>
      <Snackbar
        open={open}
        autoHideDuration={4000}
        onClose={handleClose}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <Alert
          onClose={handleClose}
          severity="error"
          variant="filled"
          sx={{ width: "100%" }}
        >
          {message}
        </Alert>
      </Snackbar>
    </div>
  );
}
