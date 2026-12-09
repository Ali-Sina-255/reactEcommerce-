import * as React from "react";
import Button from "@mui/material/Button";
import Snackbar from "@mui/material/Snackbar";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";

import type { ToastPropsInterface } from "./interfaces/ToastInterface";

export default function Toast({
  open,
  handleClick,
  handleClose,
}: ToastPropsInterface) {
  return (
    <div>
      <Button onClick={handleClick}>Open Snackbar</Button>

      <Snackbar
        anchorOrigin={{
          vertical: "top",
          horizontal: "right",
        }}
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
      >
        <Alert
          onClose={handleClose}
          severity="success"
          action={
            <>
              <Button color="inherit" size="small" onClick={handleClose}>
                UNDO
              </Button>

              <IconButton
                size="small"
                aria-label="close"
                color="inherit"
                onClick={handleClose}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </>
          }
        >
          This is a success Alert.
        </Alert>
      </Snackbar>
    </div>
  );
}
