//src/router/AppRouter
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";

import Dashboard from "../pages/Dashboard.jsx";
import BoardView from "../pages/BoardView.jsx";
import ProjectBoard from "../pages/ProjectBoard.jsx"; // Import ProjectBoard
import UserSettings from "../pages/UserSettings.jsx";
import TaskModal from "../pages/TaskModal.jsx";
import Login from "../pages/Login.jsx";
import Signup from "../pages/Signup.jsx";
import TasksPage from "../pages/TasksPage.jsx";

export default function AppRouter() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  function PrivateRoute({ children }) {
    return isAuthenticated ? children : <Navigate to="/login" replace />;
  }

  return (
    <Routes>
      {/* Public route */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <Dashboard />
          </PrivateRoute>
        }
      />

      {/* Project Board Route */}
      <Route
        path="/project/:projectId"
        element={
          <PrivateRoute>
            <ProjectBoard />
          </PrivateRoute>
        }
      />


      <Route
        path="/boards"
        element={
          <PrivateRoute>
            <BoardView />
          </PrivateRoute>
        }
      />




      <Route
        path="/settings"
        element={
          <PrivateRoute>
            <UserSettings />
          </PrivateRoute>
        }
      />
      <Route
        path="/task/:taskId"
        element={
          <PrivateRoute>
            <TaskModal />
          </PrivateRoute>
        }
      />

      {/* Redirect root */}
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      <Route path="/tasks" element={<TasksPage />} />
      <Route path="/project/:projectId/tasks" element={<TasksPage />} />


      {/* Fallback */}
      <Route path="*" element={<h1>404 - Page Not Found</h1>} />
    </Routes>
  );
}
