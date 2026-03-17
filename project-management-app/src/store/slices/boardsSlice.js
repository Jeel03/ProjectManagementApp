// src/store/slices/boardsSlice.js
import { createSlice, nanoid } from "@reduxjs/toolkit";

// These are FIXED workflow states – never editable or deletable
export const DEFAULT_COLUMNS = [
  { id: "todo", name: "To Do" },
  { id: "inprogress", name: "In Progress" },
  { id: "done", name: "Done" },
];

const initialState = {
  columns: DEFAULT_COLUMNS,   // static workflow
  list: [],                   // real boards created by user inside a project
};

const boardsSlice = createSlice({
  name: "boards",
  initialState,

  reducers: {

    // Create new board inside a project
    addBoard: {
      reducer: (state, action) => {
        state.list.push(action.payload);
      },
      prepare: ({ name, projectId }) => ({
        payload: {
          id: nanoid(),
          name,
          projectId,
        },
      }),
    },

    // Delete board (not workflow column)
    deleteBoard: (state, action) => {
      state.list = state.list.filter((b) => b.id !== action.payload);
    },

    // Rename board
    renameBoard: (state, action) => {
      const { id, name } = action.payload;
      const b = state.list.find((x) => x.id === id);
      if (b) b.name = name;
    },

    // ⚡ Reset all boards when user logs out
    resetBoards: () => initialState,

    deleteBoardsByProject: (state, action) => {
  const projectId = action.payload;
  state.list = state.list.filter((b) => b.projectId !== projectId);
},

  },
});

export const {
  addBoard,
  deleteBoard,
  renameBoard,
  resetBoards,
  deleteBoardsByProject,

} = boardsSlice.actions;

export default boardsSlice.reducer;
