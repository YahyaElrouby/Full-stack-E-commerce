import { createSlice } from "@reduxjs/toolkit";

const userData = JSON.parse(localStorage.getItem("userData") || "null");
const token = localStorage.getItem("token") || null;

const userSlice = createSlice({
  name: "user",
  initialState: {
    user: userData,
    token: token,
    isLoggedIn: !!userData && !!token,
  },
  reducers: {
    setUser: (state, action) => {
      const { user, token } = action.payload;
      state.user = user;
      state.token = token;
      state.isLoggedIn = true;
      localStorage.setItem("userData", JSON.stringify(user));
      if (token) {
        localStorage.setItem("token", token);
      }
    },

    clearUser: (state) => {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
      localStorage.removeItem("userData");
      localStorage.removeItem("token");
    },
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;
