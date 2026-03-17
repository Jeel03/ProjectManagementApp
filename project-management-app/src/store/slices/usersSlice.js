// src/store/slices/usersSlice.js
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  list: [],
};

const usersSlice = createSlice({
  name: "users",
  initialState,

  reducers: {
    inviteUser: {
      reducer: (state, action) => {
        state.list.push(action.payload);
      },
      prepare: ({ email, role = "user", projectId }) => ({
        payload: {
          id: nanoid(),
          email,
          role,
          projectId, // ⭐ now user belongs to specific project
          joinedAt: new Date().toISOString(),
        },
      }),
    },


addUser: {
  reducer: (state, action) => {
    state.list.push(action.payload);
  },
  prepare: ({ email, name, password, role = "user" }) => ({
    payload: {
      id: nanoid(),
      email,
      name,
      password,
      role,
      projectId: null, // not a project-invite user
      createdAt: new Date().toISOString(),
    },
  }),
},

    removeUser: (state, action) => {
      state.list = state.list.filter((u) => u.id !== action.payload);
    },

    updateUserRole: (state, action) => {
      const { userId, role } = action.payload;
      const user = state.list.find((u) => u.id === userId);
      if (user) user.role = role;
    },

    removeUsersByProject: (state, action) => {
      const projectId = action.payload;
      state.list = state.list.filter((u) => u.projectId !== projectId);
    },

    resetUsers: () => initialState,
  },
});

export const {
  inviteUser,
  removeUser,
  updateUserRole,
  removeUsersByProject,
  resetUsers,  addUser, 
} = usersSlice.actions;

export default usersSlice.reducer;
