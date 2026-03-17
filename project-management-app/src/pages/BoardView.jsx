// src/pages/BoardView.jsx
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import styled from "styled-components";
import { MdViewKanban, MdArrowBack } from "react-icons/md";
import BoardColumn from "../components/BoardColumn";
import TaskModal from "./TaskModal";
import useBoards from "../hooks/useBoards";
import { useModalContext } from "../context/ModalContext";

/* ── Styled Components ── */

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;

  h1 {
    margin: 0;
    font-size: 1.75rem;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 12px;
  }
`;

const HeaderIcon = styled.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lg);
  background: rgba(99, 102, 241, 0.12);
  color: var(--primary);
  font-size: 22px;
`;

const BoardsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
`;

const BoardCard = styled.div`
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 22px 24px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: all 0.25s ease;
  display: flex;
  flex-direction: column;
  gap: 14px;

  /* Decorative gradient blob */
  &::before {
    content: "";
    position: absolute;
    top: -30px;
    right: -30px;
    width: 80px;
    height: 80px;
    background: radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%);
    border-radius: 50%;
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-3px);
    border-color: var(--primary-light);
    box-shadow: var(--shadow-lg);
  }
`;

const BoardName = styled.h3`
  margin: 0;
  font-size: 1.1rem;
  font-weight: 700;
  color: var(--text-primary);
  line-height: 1.3;
`;

const CardFooter = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
`;

const ProjectTag = styled.span`
  background: rgba(99, 102, 241, 0.1);
  color: var(--primary-light);
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 20px;
  border: 1px solid rgba(99, 102, 241, 0.2);
  white-space: nowrap;
`;

const TaskCountBadge = styled.span`
  background: var(--bg-hover);
  color: var(--text-secondary);
  font-size: 12px;
  font-weight: 500;
  padding: 4px 10px;
  border-radius: 20px;
`;

const EmptyState = styled.div`
  background: var(--bg-surface);
  border: 1px dashed var(--border-light);
  border-radius: var(--radius-lg);
  padding: 48px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  grid-column: 1 / -1;

  p {
    margin: 0;
    max-width: 320px;
  }
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 8px 16px;
  border-radius: var(--radius);
  cursor: pointer;
  font-size: 14px;
  font-weight: 500;
  transition: var(--transition);

  &:hover {
    background: var(--bg-hover);
    color: var(--text-primary);
    border-color: var(--border-light);
  }
`;

/* ── Component ── */

export default function BoardView() {
  const { projectId } = useParams();
  const { boards, createBoard, deleteBoard } = useBoards();
  const navigate = useNavigate();

  // Remove workflow columns (todo, inprogress, done)
  const realBoards = boards.filter(
    (b) => !["todo", "inprogress", "done"].includes(b.id)
  );

  const tasks = useSelector((state) => state.tasks.list);
  const projects = useSelector((state) => state.projects.list);
  const [selectedBoard, setSelectedBoard] = useState(null);
  const { openModal } = useModalContext();

  // Helper: get project name by id
  const getProjectName = (pId) => {
    const proj = projects.find((p) => p.id === pId);
    if (!proj) return "No Project";
    return typeof proj.name === "string" ? proj.name : proj.name?.name || "Unnamed";
  };

  // Helper: count tasks for a board
  const getTaskCount = (boardId) =>
    tasks.filter((t) => t.boardId === boardId).length;

  // ADD BOARD FUNCTION (kept for CASE 2 — project-scoped)
  const handleAddBoard = () => {
    const name = prompt("Enter board name:");
    if (!name) return;
    createBoard({ name, projectId: projectId || null });
  };

  // -------------------------------
  // CASE 1: /boards → show ALL boards
  // -------------------------------
  if (!projectId && !selectedBoard) {
    return (
      <PageContainer>
        <PageHeader>
          <h1>
            <HeaderIcon><MdViewKanban /></HeaderIcon>
            All Boards
          </h1>
        </PageHeader>

        {realBoards.length === 0 ? (
          <EmptyState>
            <MdViewKanban size={40} style={{ color: "var(--text-muted)" }} />
            <p>No boards have been created yet. Create a project first, then add boards to it.</p>
          </EmptyState>
        ) : (
          <BoardsGrid>
            {realBoards.map((board) => (
              <BoardCard
                key={board.id}
                onClick={() => {
                  if (board.projectId) {
                    navigate(`/project/${board.projectId}`);
                  }
                }}
              >
                <BoardName>{board.name}</BoardName>
                <CardFooter>
                  <ProjectTag>{getProjectName(board.projectId)}</ProjectTag>
                  <TaskCountBadge>
                    {getTaskCount(board.id)} task{getTaskCount(board.id) !== 1 ? "s" : ""}
                  </TaskCountBadge>
                </CardFooter>
              </BoardCard>
            ))}
          </BoardsGrid>
        )}
      </PageContainer>
    );
  }

  // -------------------------------
  // CASE 2: /project/:id → boards of that project
  // -------------------------------
  if (projectId && !selectedBoard) {
    const projectBoards = realBoards.filter((b) => b.projectId === projectId);

    return (
      <PageContainer>
        <PageHeader>
          <h1>
            <BackButton onClick={() => navigate("/dashboard")}>
              <MdArrowBack size={18} /> Back
            </BackButton>
          </h1>
        </PageHeader>

        <PageHeader>
          <h1>
            <HeaderIcon><MdViewKanban /></HeaderIcon>
            Boards of This Project
          </h1>
        </PageHeader>

        <button
          onClick={handleAddBoard}
          style={{
            background: "var(--primary)",
            color: "white",
            border: "none",
            padding: "8px 18px",
            borderRadius: "var(--radius)",
            cursor: "pointer",
            fontWeight: 500,
            fontSize: "14px",
            alignSelf: "flex-start",
            transition: "var(--transition)",
          }}
        >
          + Add Board
        </button>

        {projectBoards.length === 0 ? (
          <EmptyState>
            <p>No boards in this project yet.</p>
          </EmptyState>
        ) : (
          <BoardsGrid>
            {projectBoards.map((board) => (
              <BoardCard
                key={board.id}
                onClick={() => setSelectedBoard(board)}
              >
                <BoardName>{board.name}</BoardName>
                <CardFooter>
                  <TaskCountBadge>
                    {getTaskCount(board.id)} task{getTaskCount(board.id) !== 1 ? "s" : ""}
                  </TaskCountBadge>
                </CardFooter>
              </BoardCard>
            ))}
          </BoardsGrid>
        )}
      </PageContainer>
    );
  }

  // -------------------------------
  // CASE 3: Selected board → Kanban columns
  // -------------------------------
  return (
    <PageContainer>
      <BackButton onClick={() => setSelectedBoard(null)}>
        <MdArrowBack size={18} /> Back
      </BackButton>

      <div className="kanban-columns" style={{ display: "flex", gap: "20px" }}>
        {["todo", "inprogress", "done"].map((colId) => (
          <BoardColumn
            key={colId}
            board={{
              id: colId,
              name:
                colId === "todo"
                  ? "To Do"
                  : colId === "inprogress"
                    ? "In Progress"
                    : "Done",
            }}
            tasks={tasks.filter(
              (t) => t.boardId === selectedBoard.id && t.columnId === colId
            )}
            openModal={() =>
              openModal({
                boardId: selectedBoard.id,
                columnId: colId,
                projectId: selectedBoard.projectId,
              })
            }
          />
        ))}
      </div>

      <TaskModal />
    </PageContainer>
  );
}
