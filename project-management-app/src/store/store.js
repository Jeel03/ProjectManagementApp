// src/store/store.js
import { configureStore, combineReducers } from "@reduxjs/toolkit";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage";

import authReducer from "./slices/authSlice.js";
import projectsReducer from "./slices/projectsSlice.js";
import boardsReducer from "./slices/boardsSlice.js";
import tasksReducer from "./slices/tasksSlice.js";
import usersReducer from "./slices/usersSlice.js";
import notificationReducer from "./slices/notificationSlice.js";


const rootReducer = combineReducers({
  auth: authReducer,
  projects: projectsReducer,
  boards: boardsReducer,
  tasks: tasksReducer,
  users: usersReducer,
  notifications: notificationReducer,

});

const persistConfig = {
  key: "zee-app",
  storage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false, // disable serializable check for redux-persist
    }),
});

export const persistor = persistStore(store);
export default store;