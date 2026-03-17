// src/hooks/useBulkActions.js
import useTasks from "./useTasks";

export default function useBulkActions() {
  const { removeTask, move } = useTasks();

  const deleteMany = (ids) => ids.forEach((id) => removeTask(id));
  const moveMany = (ids, boardId) => ids.forEach((id) => move(id, boardId));

  return { deleteMany, moveMany };
}
