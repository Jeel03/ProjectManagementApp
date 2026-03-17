//selector console error solve by useMemo
import { useSelector, useDispatch } from "react-redux";
import { useMemo } from "react";
import {
  addTask,
  updateTaskColumn,
  removeTasksByProject,
  deleteTask,
} from "../store/slices/tasksSlice";

export default function useTasks(projectId) {
  const dispatch = useDispatch();

  const tasks = useSelector((s) => s.tasks.list);
  const boards = useSelector((s) => s.boards.list);

  // ---- FIX WARNING: useMemo prevents new array creation every render ----
  const filteredTasks = useMemo(() => {
    const validBoardIds = new Set(boards.map((b) => b.id));

    return tasks.filter((t) => {
      if (!validBoardIds.has(t.boardId)) return false;
      return projectId ? t.projectId === projectId : true;
    });
  }, [tasks, boards, projectId]);

  const createTask = (task) => dispatch(addTask(task));

  const moveTask = (taskId, columnId) =>
    dispatch(updateTaskColumn({ taskId, columnId }));

  const deleteTasksByProject = (projectId) =>
    dispatch(removeTasksByProject(projectId));

  const removeTask = (taskId) => dispatch(deleteTask(taskId));

  return {
    tasks: filteredTasks,
    createTask,
    moveTask,
    deleteTasksByProject,
    removeTask,
    updateTaskColumn: (taskId, columnId) =>
      dispatch(updateTaskColumn({ taskId, columnId })),
  };
}
