// src/hooks/useDragAndDrop.js
import { useState } from "react";
import useTasks from "./useTasks";

export default function useDragAndDrop() {
  const [draggedTask, setDraggedTask] = useState(null);
  const { move } = useTasks();

  const startDrag = (taskId) => setDraggedTask(taskId);

  const dropOnBoard = (boardId) => {
    if (draggedTask) move(draggedTask, boardId);
    setDraggedTask(null);
  };

  return {
    draggedTask,
    startDrag,
    dropOnBoard,
  };
}
