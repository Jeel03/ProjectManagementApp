// src/pages/ProjectBoard.jsx
import React, { useState, useEffect } from "react";
import styled from "styled-components";
import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { DragDropContext } from "@hello-pangea/dnd";
import { useDispatch, useSelector } from "react-redux";
import { updateTask, addTask, deleteTask, updateTaskColumn } from "../store/slices/tasksSlice";
import { DEFAULT_COLUMNS } from "../store/slices/boardsSlice";

import useProjects from "../hooks/useProjects";
import useTasks from "../hooks/useTasks";
import useBoards from "../hooks/useBoards";
import BoardColumn from "../components/board/BoardColumn";
import Modal from "../components/ui/Modal";
import TaskForm from "../components/board/TaskForm";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { MdArrowBack, MdAdd } from "react-icons/md";

const BoardContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 24px;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border);
`;

const HeaderLeft = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Title = styled.h2`
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
`;

const ProjectBadge = styled.span`
  background: rgba(99, 102, 241, 0.12);
  color: var(--primary-light);
  font-size: 13px;
  font-weight: 500;
  padding: 5px 14px;
  border-radius: 20px;
  border: 1px solid rgba(99, 102, 241, 0.25);
  letter-spacing: 0.02em;
`;

const TabsContainer = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;
  padding-bottom: 16px;
  border-bottom: 1px solid var(--border);
`;

const Tab = styled.button`
  background: ${(props) => (props.active ? "var(--primary)" : "var(--bg-card)")};
  color: ${(props) => (props.active ? "white" : "var(--text-secondary)")};
  border: 1px solid ${(props) => (props.active ? "var(--primary)" : "var(--border)")};
  padding: 9px 20px;
  border-radius: 24px;
  cursor: pointer;
  font-weight: 500;
  font-size: 14px;
  transition: all 0.2s ease;
  box-shadow: ${(props) => (props.active ? "0 2px 8px rgba(99, 102, 241, 0.3)" : "none")};

  &:hover {
    background: ${(props) => (props.active ? "var(--primary-hover)" : "var(--bg-hover)")};
    transform: translateY(-1px);
  }
`;

const ColumnsContainer = styled.div`
  display: flex;
  gap: 24px;
  overflow-x: auto;
  padding-bottom: 16px;
  flex: 1;
  align-items: flex-start;
  
  /* Custom Scrollbar */
  &::-webkit-scrollbar {
    height: 12px;
  }
  &::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.05);
    border-radius: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--bg-card);
    border-radius: 6px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: var(--bg-hover);
  }
`;

const EmptyBoardState = styled.div`
  text-align: center;
  margin-top: 40px;
  color: var(--text-secondary);
`;

export default function ProjectBoard() {
    const { projectId } = useParams();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const dispatch = useDispatch();

    const { projects } = useProjects();
    const { tasks } = useTasks(projectId);
    const { boards, createBoard } = useBoards();

    // Derived State
    const project = projects.find(p => p.id === projectId);
    const projectBoards = boards.filter(b => b.projectId === projectId);

    const [selectedBoardId, setSelectedBoardId] = useState(null);
    const [isCreateBoardModalOpen, setIsCreateBoardModalOpen] = useState(false);
    const [newBoardName, setNewBoardName] = useState("");

    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [currentColumnId, setCurrentColumnId] = useState("todo");
    const [editingTask, setEditingTask] = useState(null);

    // Initialize Selection
    useEffect(() => {
        if (!projectBoards.length) {
            // If new project or no boards, open modal
            // But check if we already opened it to avoid double opening if logic re-runs?
            // Actually, simply:
            setIsCreateBoardModalOpen(true);
        } else {
            // Priority: URL Param -> First Board
            const boardIdFromUrl = searchParams.get("board");
            const targetBoard = projectBoards.find(b => b.id === searchParams.get("board")) || projectBoards[0];

            if (targetBoard && !selectedBoardId) {
                setSelectedBoardId(targetBoard.id);
            }
        }
    }, [projectBoards.length, projectId]); // Run matches board count changes

    const onDragEnd = (result) => {
        const { destination, source, draggableId } = result;

        if (!destination) return;

        if (
            destination.droppableId === source.droppableId &&
            destination.index === source.index
        ) {
            return;
        }

        const newColumnId = destination.droppableId;

        // Dispatch update task column
        dispatch(updateTaskColumn({ taskId: draggableId, columnId: newColumnId }));
    };

    // --- Board Management ---
    const handleCreateBoard = () => {
        if (!newBoardName.trim()) return;
        createBoard({ name: newBoardName, projectId });
        setNewBoardName("");
        setIsCreateBoardModalOpen(false);
        // The new board will appear in projectBoards. The effect might select it if it's the first one.
        // Or we can manually select it if we want.
        // Implementation: createBoard likely async in real app, but here synchronous dispatch.
    };

    // --- Task Management ---
    const openTaskModal = (columnId, taskToEdit = null) => {
        setCurrentColumnId(columnId);
        setEditingTask(taskToEdit);
        setIsTaskModalOpen(true);
    };

    const handleTaskSubmit = (formData) => {
        if (editingTask) {
            dispatch(updateTask({
                id: editingTask.id,
                ...formData
            }));
        } else {
            dispatch(addTask({
                ...formData,
                boardId: selectedBoardId,
                projectId: projectId,
                columnId: currentColumnId
            }));
        }

        setIsTaskModalOpen(false);
        setEditingTask(null);
    };

    const handleDeleteTask = (taskId) => {
        if (window.confirm("Delete this task?")) {
            dispatch(deleteTask(taskId));
        }
    }

    if (!project) return <div>Project not found</div>;

    return (
        <BoardContainer>
            <Header>
                <HeaderLeft>
                    <Button variant="secondary" onClick={() => navigate("/dashboard")}>
                        <MdArrowBack /> Back
                    </Button>
                    <div>
                        <Title>
                            {project.name}
                            <ProjectBadge>Project</ProjectBadge>
                        </Title>
                    </div>
                </HeaderLeft>
            </Header>

            {/* Board Tabs */}
            {projectBoards.length > 0 && (
                <TabsContainer>
                    {projectBoards.map(board => (
                        <Tab
                            key={board.id}
                            active={selectedBoardId === board.id}
                            onClick={() => setSelectedBoardId(board.id)}
                        >
                            {board.name}
                        </Tab>
                    ))}
                    <Button variant="ghost" onClick={() => setIsCreateBoardModalOpen(true)}>
                        <MdAdd /> New Board
                    </Button>
                </TabsContainer>
            )}

            {/* Kanban or Empty State */}
            {projectBoards.length === 0 ? (
                <EmptyBoardState>
                    <h3>No boards created yet</h3>
                    <p>Create a board to start organizing your tasks.</p>
                    <Button onClick={() => setIsCreateBoardModalOpen(true)}>Create Board</Button>
                </EmptyBoardState>
            ) : (
                <DragDropContext onDragEnd={onDragEnd}>
                    <ColumnsContainer>
                        {DEFAULT_COLUMNS.map(column => (
                            <BoardColumn
                                key={column.id}
                                board={column}
                                // Filter tasks by Project AND Selected Board AND Column
                                tasks={tasks.filter(t =>
                                    t.boardId === selectedBoardId &&
                                    t.projectId === projectId &&
                                    t.columnId === column.id
                                )}
                                onAddTask={() => openTaskModal(column.id)}
                                onEditTask={(task) => openTaskModal(column.id, task)}
                                onDeleteTask={handleDeleteTask}
                            />
                        ))}
                    </ColumnsContainer>
                </DragDropContext>
            )}

            {/* Create Board Modal */}
            <Modal
                isOpen={isCreateBoardModalOpen}
                onClose={() => {
                    // Only allow close if there is at least one board, otherwise force creation
                    if (projectBoards.length > 0) setIsCreateBoardModalOpen(false);
                }}
                title="Create New Board"
                footer={
                    <>
                        {projectBoards.length > 0 && (
                            <Button variant="secondary" onClick={() => setIsCreateBoardModalOpen(false)}>Cancel</Button>
                        )}
                        <Button onClick={handleCreateBoard}>Create Board</Button>
                    </>
                }
            >
                <Input
                    label="Board Name"
                    placeholder="e.g. Development, Marketing"
                    value={newBoardName}
                    onChange={(e) => setNewBoardName(e.target.value)}
                    autoFocus
                    onKeyDown={(e) => e.key === 'Enter' && handleCreateBoard()}
                />
            </Modal>

            {/* Task Modal */}
            <Modal
                isOpen={isTaskModalOpen}
                onClose={() => setIsTaskModalOpen(false)}
                title={editingTask ? "Edit Task" : "Create New Task"}
                footer={null}
            >
                {isTaskModalOpen && (
                    <TaskForm
                        initialData={editingTask}
                        onSubmit={handleTaskSubmit}
                        onCancel={() => setIsTaskModalOpen(false)}
                    />
                )}
            </Modal>
        </BoardContainer>
    );
}
