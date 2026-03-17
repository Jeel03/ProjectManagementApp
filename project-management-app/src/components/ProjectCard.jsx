// src/components/ProjectCard.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import useProjects from "../hooks/useProjects";
import useBoards from "../hooks/useBoards";
import useTasks from "../hooks/useTasks";

export default function ProjectCard({ project }) {
  const { removeProject } = useProjects();
  const navigate = useNavigate();
  const { deleteBoardsByProject } = useBoards();
  const { deleteTasksByProject } = useTasks();

  const handleDelete = (e) => {
    e.stopPropagation();
    if (window.confirm("Are you sure you want to delete this project?")) {
      deleteBoardsByProject(project.id);
      deleteTasksByProject(project.id);
      removeProject(project.id);
    }
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02, translateY: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="project-card"
      style={{
        cursor: "pointer",
        position: "relative",
        height: "140px",
        padding: "24px",
        borderRadius: "16px",
        background: "var(--bg-card)",
        boxShadow: "var(--shadow-sm)",
        border: "1px solid var(--border-light)",
        transition: "all 0.2s ease",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden"
      }}
      onClick={(e) => {
        // Prevent navigation if clicking delete button
        if (e.target.closest('.delete-btn')) return;
        navigate(`/project/${project.id}`);
      }}
    >
      {/* Decorative gradient blob */}
      <div style={{
        position: "absolute",
        top: "-40px",
        right: "-40px",
        width: "100px",
        height: "100px",
        background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, rgba(0,0,0,0) 70%)",
        borderRadius: "50%",
        pointerEvents: "none"
      }} />

      <div style={{ zIndex: 1 }}>
        <div className="project-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <h3 style={{
            margin: 0,
            fontSize: "1.2rem",
            fontWeight: "700",
            color: "var(--text-primary)",
            lineHeight: 1.3
          }}>
            {typeof project.name === "string"
              ? project.name
              : project.name?.name || "Unnamed Project"}
          </h3>

          <span
            className="material-icons delete-btn"
            style={{
              cursor: "pointer",
              color: "var(--text-muted)",
              opacity: 0, // Hidden by default, shown on hover
              transition: "all 0.2s",
              fontSize: "18px",
              padding: "4px",
              borderRadius: "4px"
            }}
            title="Delete Project"
            onClick={handleDelete}
            onMouseEnter={(e) => {
              e.target.style.color = "var(--error)";
              e.target.style.background = "rgba(239, 68, 68, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.target.style.color = "var(--text-muted)";
              e.target.style.background = "transparent";
            }}
          >
            delete
          </span>
        </div>
      </div>

      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginTop: "auto",
        zIndex: 1
      }}>
        <span style={{
          fontSize: "12px",
          color: "var(--text-secondary)",
          background: "var(--bg-hover)",
          padding: "4px 10px",
          borderRadius: "20px",
          fontWeight: "500"
        }}>
          Active Project
        </span>
      </div>

      <style jsx>{`
        .project-card:hover .delete-btn {
          opacity: 1 !important;
        }
        .project-card:hover {
          border-color: var(--primary-light);
          box-shadow: var(--shadow-lg);
        }
      `}</style>
    </motion.div>
  );
}
