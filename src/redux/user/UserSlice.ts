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
      state.isAuthenticated = true;
    },
  },
});

export const { setUser } = userSlice.actions;

export default userSlice.reducer;
