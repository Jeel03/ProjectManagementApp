import React, { useState } from "react";
import { useSelector } from "react-redux";
import styled from "styled-components";
import { MdChecklist, MdArrowBack, MdDelete, MdCalendarToday, MdFlag, MdPerson } from "react-icons/md";
import useTasks from "../hooks/useTasks";
import useProjects from "../hooks/useProjects";
import useBoards from "../hooks/useBoards";
import { useParams, useNavigate } from "react-router-dom";
import { useModalContext } from "../context/ModalContext";

/* ── Styled Components ── */

const PageContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const PageHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
  padding-bottom: 20px;
  border-bottom: 1px solid var(--border);
`;

const BackButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: var(--bg-card);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 8px 14px;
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

const Title = styled.h1`
  margin: 0;
  font-size: 1.75rem;
  font-weight: 700;
`;

const FiltersBar = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
`;

const StyledSelect = styled.select`
  background: var(--bg-card);
  border: 1px solid var(--border);
  color: var(--text-secondary);
  padding: 9px 14px;
  border-radius: var(--radius);
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
  transition: var(--transition);
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 10px center;
  padding-right: 32px;

  &:hover {
    border-color: var(--border-light);
    color: var(--text-primary);
  }

  &:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.15);
  }

  option {
    background: var(--bg-surface);
    color: var(--text-primary);
  }
`;

const TaskList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const TaskCard = styled.div`
  background: var(--bg-card);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  padding: 20px 24px;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  cursor: pointer;
  transition: all 0.2s ease;
  position: relative;
  overflow: hidden;

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: ${(props) =>
    props.$priority === "high"
      ? "var(--error)"
      : props.$priority === "medium"
        ? "var(--warning)"
        : "var(--success)"};
    border-radius: 3px 0 0 3px;
  }

  &:hover {
    border-color: var(--primary-light);
    transform: translateY(-2px);
    box-shadow: var(--shadow-lg);
  }
`;

const TaskInfo = styled.div`
  flex: 1;
  min-width: 0;
`;

const TaskTitle = styled.h4`
  margin: 0 0 6px 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--text-primary);
`;

const TaskDescription = styled.p`
  margin: 0 0 12px 0;
  font-size: 13px;
  color: var(--text-muted);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const MetaRow = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
`;

const MetaTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 12px;
  font-weight: 500;
  padding: 3px 10px;
  border-radius: 20px;
  background: ${(props) => props.$bg || "var(--bg-hover)"};
  color: ${(props) => props.$color || "var(--text-secondary)"};

  svg {
    width: 13px;
    height: 13px;
  }
`;

const StatusBadge = styled.span`
  display: inline-flex;
  align-items: center;
  font-size: 11px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  padding: 3px 10px;
  border-radius: 20px;
  background: ${(props) =>
    props.$status === "done"
      ? "rgba(16, 185, 129, 0.12)"
      : props.$status === "inprogress"
        ? "rgba(59, 130, 246, 0.12)"
        : "rgba(245, 158, 11, 0.12)"};
  color: ${(props) =>
    props.$status === "done"
      ? "var(--success)"
      : props.$status === "inprogress"
        ? "var(--info)"
        : "var(--warning)"};
`;

const TaskRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 8px;
  flex-shrink: 0;
`;

const DetailRow = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: var(--text-muted);
  white-space: nowrap;

  svg {
    width: 14px;
    height: 14px;
    color: var(--text-muted);
  }
`;

const PriorityBadge = styled.span`
  font-size: 11px;
  font-weight: 600;
  text-transform: capitalize;
  padding: 3px 10px;
  border-radius: 20px;
  background: ${(props) =>
    props.$priority === "high"
      ? "rgba(239, 68, 68, 0.12)"
      : props.$priority === "medium"
        ? "rgba(245, 158, 11, 0.12)"
        : "rgba(16, 185, 129, 0.12)"};
  color: ${(props) =>
    props.$priority === "high"
      ? "var(--error)"
      : props.$priority === "medium"
        ? "var(--warning)"
        : "var(--success)"};
`;

const DeleteButton = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: rgba(239, 68, 68, 0.08);
  border: 1px solid rgba(239, 68, 68, 0.15);
  color: var(--error);
  padding: 5px 12px;
  border-radius: var(--radius);
  cursor: pointer;
  font-size: 12px;
  font-weight: 500;
  transition: all 0.2s ease;
  opacity: 0;

  svg {
    width: 14px;
    height: 14px;
  }

  ${TaskCard}:hover & {
    opacity: 1;
  }

  &:hover {
    background: rgba(239, 68, 68, 0.18);
    border-color: rgba(239, 68, 68, 0.3);
  }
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

  p {
    margin: 0;
    max-width: 320px;
  }
`;

/* ── Helper ── */
const statusLabel = (columnId) => {
  if (columnId === "todo") return "To Do";
  if (columnId === "inprogress") return "In Progress";
  if (columnId === "done") return "Done";
  return columnId;
};

/* ── Component ── */

export default function TasksPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const { tasks, removeTask } = useTasks();
  const { projects } = useProjects();
  const { boards } = useBoards();
  const { openModal } = useModalContext();

  // FILTERS
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPriority, setFilterPriority] = useState("");
  const [sortDue, setSortDue] = useState("");

  // APPLY FILTERS
  let filteredTasks = tasks;

  if (filterStatus) {
    filteredTasks = filteredTasks.filter((t) => t.columnId === filterStatus);
  }

  if (filterPriority) {
    filteredTasks = filteredTasks.filter((t) => t.priority === filterPriority);
  }

  if (sortDue === "newest") {
    filteredTasks = [...filteredTasks].sort(
      (a, b) => new Date(b.dueDate) - new Date(a.dueDate)
    );
  } else if (sortDue === "oldest") {
    filteredTasks = [...filteredTasks].sort(
      (a, b) => new Date(a.dueDate) - new Date(b.dueDate)
    );
  }

  return (
    <PageContainer>
      {/* Header */}
      <PageHeader>
        <BackButton onClick={() => navigate(-1)}>
          <MdArrowBack size={16} /> Back
        </BackButton>
        <HeaderIcon><MdChecklist /></HeaderIcon>
        <Title>{projectId ? "Tasks in Project" : "All Tasks"}</Title>
      </PageHeader>

      {/* Filters */}
      <FiltersBar>
        <StyledSelect value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option value="">All Status</option>
          <option value="todo">To Do</option>
          <option value="inprogress">In Progress</option>
          <option value="done">Done</option>
        </StyledSelect>

        <StyledSelect value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
          <option value="">All Priority</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </StyledSelect>

        <StyledSelect value={sortDue} onChange={(e) => setSortDue(e.target.value)}>
          <option value="">Sort by Due Date</option>
          <option value="newest">Newest First</option>
          <option value="oldest">Oldest First</option>
        </StyledSelect>
      </FiltersBar>

      {/* Task List */}
      {filteredTasks.length === 0 ? (
        <EmptyState>
          <MdChecklist size={40} style={{ color: "var(--text-muted)" }} />
          <p>No tasks found matching your filters.</p>
        </EmptyState>
      ) : (
        <TaskList>
          {filteredTasks.map((task) => {
            const project = projects.find((p) => p.id === task.projectId);
            const board = boards.find((b) => b.id === task.boardId);
            const projectName = project
              ? typeof project.name === "string" ? project.name : project.name?.name || "Unnamed"
              : "None";

            return (
              <TaskCard
                key={task.id}
                $priority={task.priority}
                onClick={() => openModal({ ...task })}
              >
                <TaskInfo>
                  <TaskTitle>{task.title}</TaskTitle>
                  {task.description && (
                    <TaskDescription>{task.description}</TaskDescription>
                  )}
                  <MetaRow>
                    <MetaTag $bg="rgba(99, 102, 241, 0.1)" $color="var(--primary-light)">
                      {projectName}
                    </MetaTag>
                    <MetaTag>
                      {board?.name || "No Board"}
                    </MetaTag>
                    <StatusBadge $status={task.columnId}>
                      {statusLabel(task.columnId)}
                    </StatusBadge>
                  </MetaRow>
                </TaskInfo>

                <TaskRight>
                  <DetailRow>
                    <MdCalendarToday />
                    {task.dueDate || "No date"}
                  </DetailRow>
                  <PriorityBadge $priority={task.priority}>
                    {task.priority || "none"}
                  </PriorityBadge>
                  <DetailRow>
                    <MdPerson />
                    {task.assignee || "Unassigned"}
                  </DetailRow>
                  <DeleteButton
                    onClick={(e) => {
                      e.stopPropagation();
                      removeTask(task.id);
                    }}
                  >
                    <MdDelete /> Delete
                  </DeleteButton>
                </TaskRight>
              </TaskCard>
            );
          })}
        </TaskList>
      )}
    </PageContainer>
  );
}
