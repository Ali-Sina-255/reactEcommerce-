import { createSlice } from "@reduxjs/toolkit";
import type { AlertColor } from "@mui/material/Alert";

interface ToastStateInterface {
  open: boolean;
  message: string;
  severity: AlertColor;
}

const initialState: ToastStateInterface = {
  open: false,
  message: "",
  severity: "info",
};

export const ToastSlice = createSlice({
  name: "toast",

  initialState,
  reducers: {
    showToast: (state, action) => {
      state.open = true;
      state.message = action.payload.message;
      state.severity = action.payload.severity || "info";
    },

    hideToast: (state) => {
      state.open = false;
      state.message = "";
    },
  },
});
export const { showToast, hideToast } = ToastSlice.actions;

export default ToastSlice.reducer;
