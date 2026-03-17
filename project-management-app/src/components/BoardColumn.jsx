// src/components/BoardColumn.jsx
import React from "react";
import TaskCard from "./TaskCard";
import { useDrop } from "react-dnd";
import useTasks from "../hooks/useTasks";

export default function BoardColumn({ board, tasks, openModal }) {
  const { updateTaskColumn } = useTasks();

  const [, drop] = useDrop({
    accept: "TASK",
    drop: (item) => {
      updateTaskColumn(item.id, board.id); // move task to this column
    },
  });

  return (
    <div className="board-column" ref={drop}>
      <h3 className="board-name">{board.name}</h3>

      {/* Add Task Button */}
      <div className="add-task">
        <button onClick={() => openModal(board.id)}>+ Add Task</button>
      </div>

      {/* Tasks */}
      <div className="task-list">
        {tasks.length > 0 ? (
          tasks.map((task) => <TaskCard key={task.id} task={task} />)
        ) : (
          <p className="empty-text">No tasks yet</p>
        )}
      </div>
    </div>
  );
}
