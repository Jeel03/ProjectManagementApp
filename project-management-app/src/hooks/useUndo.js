// src/hooks/useUndo.js
import { useState } from "react";
import useTasks from "./useTasks";

export default function useUndo() {
  const { editTask, move } = useTasks();
  const [lastAction, setLastAction] = useState(null);

  const trackMove = (taskId, fromBoard, toBoard) => {
    setLastAction({ type: "move", taskId, fromBoard, toBoard });
  };

  const trackEdit = (prevData) => {
    setLastAction({ type: "edit", prevData });
  };

  const undo = () => {
    if (!lastAction) return;

    if (lastAction.type === "move") {
      move(lastAction.taskId, lastAction.fromBoard);
    }

    if (lastAction.type === "edit") {
      editTask(lastAction.prevData);
    }

    setLastAction(null);
  };

  return { undo, trackMove, trackEdit };
}
