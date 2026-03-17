// src/store/slices/notificationSlice.js
import { createSlice } from "@reduxjs/toolkit";

const notificationSlice = createSlice({
  name: "notifications",
  initialState: [],
  reducers: {
    addNotification: {
      reducer(state, action) {
        state.push(action.payload);
      },
      prepare(notification) {
        return {
          payload: {
            id: Date.now(),
            ...notification,
          },
        };
      },
    },

    removeNotification(state, action) {
      return state.filter((n) => n.id !== action.payload);
    }
  },
});

export const { addNotification, removeNotification } = notificationSlice.actions;
export default notificationSlice.reducer;

