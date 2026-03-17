// src/store/slices/projectsSlice.js
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  list: [],
  selectedProjectId: null,
};

const projectsSlice = createSlice({
  name: "projects",
  initialState,

  reducers: {
    
  addProject: {
  reducer: (state, action) => {
    state.list.push(action.payload);
  },
  prepare: (input) => {
    // input can be string or object
    if (typeof input === "string") {
      return {
        payload: {
          id: nanoid(),
          name: input, // string ✅
          createdAt: new Date().toISOString(),
        },
      };
    } else if (typeof input === "object" && input !== null) {
      // object: make sure name is a string
      return {
        payload: {
          id: input.id || nanoid(),
          name: typeof input.name === "string" ? input.name : input.name?.name || "Unnamed Project",
          createdAt: input.createdAt || new Date().toISOString(),
        },
      };
    } else {
      throw new Error("Invalid project input");
    }
  },
},


    updateProject: (state, action) => {
      const { id, name } = action.payload;
      const p = state.list.find((x) => x.id === id);
      if (p) p.name = name;
    },

    deleteProject: (state, action) => {
      state.list = state.list.filter((p) => p.id !== action.payload);

      // If deleted project was selected → clear selection
      if (state.selectedProjectId === action.payload) {
        state.selectedProjectId = null;
      }
    },

    selectProject: (state, action) => {
      state.selectedProjectId = action.payload;
    },

    // 🔥 Needed for resetting user data on login/logout
    resetProjects: () => initialState,
  },
});

export const {
  addProject,
  updateProject,
  deleteProject,
  selectProject,
  resetProjects,
} = projectsSlice.actions;

export default projectsSlice.reducer;
