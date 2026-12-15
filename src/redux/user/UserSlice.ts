import { createSlice } from '@reduxjs/toolkit';

interface userPayloadInterface {
  user: userDataInterface;
  isAuthenticated: boolean;
}

const initialState: userPayloadInterface = {
  user: {
    name: '',
    email: '',
    password: '',
    role: 'USER',
  },

  isAuthenticated: false,
};

export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action) => {
      state.user.name = action.payload.name;
      state.user.email = action.payload.email;
      state.user.password = action.payload.password;
      state.user.role = action.payload.role;
      state.isAuthenticated = true;
    },
    clearUser: (state) => {
      state.user = {
        name: '',
        email: '',
        password: '',
        role: 'USER',
      };
      state.isAuthenticated = false;
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;

export default userSlice.reducer;
