// src/store/slices/tasksSlice.js
import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  list: [],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: {
      reducer: (state, action) => {
        state.list.push(action.payload);
      },
      prepare: (data) => ({
        payload: {
          id: nanoid(),
          title: data.title,
          description: data.description || "",
          assignee: data.assignee || null,
          priority: data.priority || "medium",
          dueDate: data.dueDate || null,
          boardId: data.boardId,
          projectId: data.projectId,
          columnId: data.columnId || "todo", // default To Do
          createdAt: new Date().toISOString(),
        },
      }),
    },

    updateTask: (state, action) => {
      const task = state.list.find((t) => t.id === action.payload.id);
      if (task) Object.assign(task, action.payload);
    },

    updateTaskColumn: (state, action) => {
      const { taskId, columnId } = action.payload;
      const task = state.list.find((t) => t.id === taskId);
      if (task) task.columnId = columnId;
    },

    deleteTask: (state, action) => {
      state.list = state.list.filter((t) => t.id !== action.payload);
    },

    removeTasksByBoard: (state, action) => {
      const boardId = action.payload;
      state.list = state.list.filter((t) => t.boardId !== boardId);
    },

  removeTasksByProject: (state, action) => {
  const projectId = action.payload; // ⚡ make sure to get payload
  state.list = state.list.filter((t) => t.projectId !== projectId);
},


    resetTasks: () => initialState,
  },
});

export const {
  addTask,
  updateTaskColumn,
  updateTask,
  deleteTask,
  removeTasksByBoard,
  removeTasksByProject,
  resetTasks,
} = tasksSlice.actions;

export default tasksSlice.reducer;
