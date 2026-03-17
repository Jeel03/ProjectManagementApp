// src/hooks/useBoards.js
import { useSelector, useDispatch } from "react-redux";
import {
  addBoard,
  deleteBoard,
  deleteBoardsByProject,  // ✅ correct import
} from "../store/slices/boardsSlice";

import { removeTasksByBoard, removeTasksByProject } from "../store/slices/tasksSlice";
// import { addProject } from "../store/slices/projectsSlice";

export default function useBoards() {
  const dispatch = useDispatch();

  const boards = useSelector((s) => s.boards.list);
  const projects = useSelector((s) => s.projects.list);

  // -------------------------------
  // CREATE BOARD
  // -------------------------------
  const createBoard = ({ name, projectId }) => {
    if (!name || !projectId) return;
    dispatch(addBoard({ name, projectId }));
  };

  // -------------------------------
  // DELETE SINGLE BOARD + ITS TASKS
  // -------------------------------
  const deleteSingleBoard = (boardId) => {
    dispatch(deleteBoard(boardId));      // remove board
    dispatch(removeTasksByBoard(boardId)); // remove tasks
  };

  // -------------------------------
  // DELETE ALL BOARDS WHEN PROJECT DELETED
  // -------------------------------
  const deleteBoardsByProjectId = (projectId) => {
    dispatch(deleteBoardsByProject(projectId));   // remove boards
    dispatch(removeTasksByProject(projectId));    // remove all tasks under that project
  };

  return {
    boards,
    createBoard,
    deleteBoard: deleteSingleBoard,
    deleteBoardsByProject: deleteBoardsByProjectId,
  };
}
