// src/hooks/useNotifications.js
import { useDispatch } from "react-redux";
import { addNotification, removeNotification } from "../store/slices/notificationSlice";

export default function useNotifications() {
  const dispatch = useDispatch();

  return {
    success: (msg) => dispatch(addNotification({ type: "success", message: msg })),
    error: (msg) => dispatch(addNotification({ type: "error", message: msg })),
    info: (msg) => dispatch(addNotification({ type: "info", message: msg })),
    remove: (id) => dispatch(removeNotification(id)),
  };
}
