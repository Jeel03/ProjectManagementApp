// src/components/TaskCard.jsx
import React from "react";
import { motion } from "framer-motion";
import { useDrag } from "react-dnd";


export default function TaskCard({ task }) {
  const [{ isDragging }, dragRef] = useDrag(() => ({
    type: "TASK",
    item: { id: task.id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <motion.div
      ref={dragRef}
      className="task-card hover-lift"
      style={{
        opacity: isDragging ? 0.4 : 1,
      }}
      whileHover={{ scale: 1.02 }}
    >
      <div className="task-top">
        <h4 className="task-title">{task.title}</h4>
        <span className={`priority-tag priority-${task.priority}`}>
          {task.priority}
        </span>
      </div>

      <p className="task-desc">
        {task.description || "No description available."}
      </p>

      <div className="task-footer">
        <span className="task-date">
           {task.dueDate || "No date"}
        </span>
        <span className="task-assignee">{task.assignee || "Unassigned"}</span>
      </div>
    </motion.div>
  );
}
