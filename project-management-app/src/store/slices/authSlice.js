// src/store/slices/authSlice.js
import { createSlice } from "@reduxjs/toolkit";
import { resetBoards } from "./boardsSlice";
import { resetTasks } from "./tasksSlice";
import { resetProjects } from "./projectsSlice";
import { resetUsers } from "./usersSlice";

const initialState = {
  user: null,
  isAuthenticated: false,
  role: "user",
};

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {
    signup: (state) => state,

    login: (state, action) => {
      const { email, name, role } = action.payload;

      state.user = {
        email,
        name,
        role
      };

      state.role = role;
      state.isAuthenticated = true;
    },

    logout: (state) => {
      state.user = null;
      state.role = "user";
      state.isAuthenticated = false;
    },
  },
});

// Export reducers
export const { login, logout, signup } = authSlice.actions;

// MASTER RESET
export const resetAllUserData = () => (dispatch) => {
  dispatch(resetProjects());
  dispatch(resetBoards());
  dispatch(resetTasks());
  dispatch(resetUsers());
};

export default authSlice.reducer;
