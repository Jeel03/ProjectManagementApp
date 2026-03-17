// src/components/Notification.jsx
import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeNotification } from "../store/slices/notificationSlice";
import "../styles/notifications.css";

export default function Notification() {
  const notifications = useSelector((state) => state.notifications);
  const dispatch = useDispatch();

  return (
    <div className="notification-wrapper">
      {notifications.map((note) => (
        <div key={note.id} className={`toast toast-${note.type}`}>
          <span>{note.message}</span>

          <button
            className="toast-close"
            onClick={() => dispatch(removeNotification(note.id))}
          >
            ✕
          </button>

          <div
            className="toast-timer"
            onAnimationEnd={() => dispatch(removeNotification(note.id))}
          />
        </div>
      ))}
    </div>
  );
}
