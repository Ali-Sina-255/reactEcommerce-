import { configureStore } from '@reduxjs/toolkit';
import ToastSlice from './toast/ToastSlices';
import userSlice from './user/UserSlice';
export const Store = configureStore({
  reducer: {
    toast: ToastSlice,
    user: userSlice,
  },
});

export type RootState = ReturnType<typeof Store.getState>;
export type AppDispatch = typeof Store.dispatch;
export type AppStore = typeof Store;
