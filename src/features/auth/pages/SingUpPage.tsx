import React, { useState } from "react";
import SignUp from "../components/SingUp";
import type { SnackbarCloseReason } from "@mui/material/Snackbar";
import Toast from "@/components/Toast";

const SingUpPages = () => {
  const [open, setOpen] = useState(false);

  const handleClick = () => {
    setOpen(true);
  };

  const handleClose = (
    event?: React.SyntheticEvent | Event,
    reason?: SnackbarCloseReason,
  ) => {
    if (reason === "clickaway") {
      return;
    }

    setOpen(false);
  };
  return (
    <div>
      <SignUp handleClick={handleClick} />
      <Toast open={open} handleClick={handleClick} handleClose={handleClose} />
    </div>
  );
};

export default SingUpPages;
