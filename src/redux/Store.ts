import { configureStore } from "@reduxjs/toolkit";
import ToastSlice from "./toast/ToastSlices";
export const Store = configureStore({
  reducer: {
    toast: ToastSlice,
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;
export type AppStore = typeof Store;
