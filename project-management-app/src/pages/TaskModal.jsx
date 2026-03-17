import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useModalContext } from "../context/ModalContext";
import { addTask } from "../store/slices/tasksSlice";

const TaskModal = () => {
  const dispatch = useDispatch();
  const { isOpen, closeModal, payload } = useModalContext();

  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");
  const [priority, setPriority] = useState("Medium");

  if (!isOpen) return null;

  const handleSave = () => {
    if (!title.trim()) {
      alert("Task title is required");
      return;
    }

    const newTask = {
      id: Date.now(),
      title,
      description: desc,
      priority,
      boardId: payload.boardId,
      columnId: payload.columnId, // IMPORTANT
      projectId: payload.projectId,
      createdAt: new Date().toISOString(),
    };

    dispatch(addTask(newTask)); // SAVE INTO REDUX

    // Clear fields
    setTitle("");
    setDesc("");
    setPriority("Medium");

    closeModal(); // close modal
  };


  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-header">
          <h2>Create Task</h2>
          <button className="close-btn" onClick={closeModal}>×</button>
        </div>

        <div className="modal-body">
          <label>Title</label>
          <input 
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <label>Description</label>
          <textarea
            placeholder="Add details..."
            rows="4"
            value={desc}
            onChange={(e) => setDesc(e.target.value)}
          ></textarea>

          <label>Priority</label>
          <select 
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
          >
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>

        <div className="modal-footer">
          <button className="save-btn" onClick={handleSave}>
            Save Task
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskModal;
