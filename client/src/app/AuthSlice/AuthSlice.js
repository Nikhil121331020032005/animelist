import { createSlice } from "@reduxjs/toolkit";

const tokenFromStorage = localStorage.getItem("token")

const initialState = {
    token: tokenFromStorage || null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
reducers: {
    setCredentials: (state, action) => {
      const { token} = action.payload;
      state.token = token;
      localStorage.setItem("token", token); // ✅ save in localStorage
    },
    logout: (state) => {
      state.token = null;
      localStorage.removeItem("token"); // ✅ remove on logout
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;