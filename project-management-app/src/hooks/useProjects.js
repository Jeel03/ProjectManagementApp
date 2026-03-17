// src/hooks/useProjects.js
import { useDispatch, useSelector } from "react-redux";
import {
  addProject,
  updateProject,
  deleteProject,
  selectProject,
} from "../store/slices/projectsSlice";
import useNotifications from "./useNotifications";

export default function useProjects() {
  const dispatch = useDispatch();
  const notify = useNotifications();
  const { list, selectedProjectId } = useSelector((s) => s.projects);

  const createProject = (name) => {
    const action = addProject(name);
    dispatch(action);
    notify.success("Project created!");
    return action.payload;
  };



  const editProject = (id, name) => {
    dispatch(updateProject({ id, name }));
    notify.info("Project updated");
  };

  const removeProject = (id) => {
    dispatch(deleteProject(id));
    notify.error("Project deleted");
  };

  const select = (id) => dispatch(selectProject(id));

  return {
    projects: list,
    selectedProjectId,
    createProject,
    editProject,
    removeProject,
    select,
  };
}
