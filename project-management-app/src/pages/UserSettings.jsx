// src/pages/UserSettings.jsx
import React from "react";
import useUsers from "../hooks/useUsers.js";
import useNotifications from "../hooks/useNotifications.js";
import "../styles/dashboard.css";

export default function UserSettings() {
  const { users, invite, remove } = useUsers();
  const notify = useNotifications();

  const handleAdd = () => {
    const email = prompt("Enter user email:");
    if (!email) return;
    const role = prompt("Enter role (user/admin):") || "user";
    invite(email, role);
    notify.success("User invited!");
  };

  return (
    <div className="settings-page">
      <h1 className="settings-title">Team Members</h1>

      <button onClick={handleAdd} className="btn-primary">+ Invite New User</button>

      <div className="settings-user-list">
        {users.length === 0 && <p>No team members yet.</p>}

        {users.map((user) => (
          <div className="settings-user-card" key={user.id}>
            <div>
              <strong>{user.email}</strong>
              <p className="user-role">Role: {user.role}</p>
            </div>
            <button
              className="btn-danger"
              onClick={() => {
                remove(user.id);
                notify.info("User removed");
              }}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
