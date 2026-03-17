// src/components/board/TaskCard.jsx
import React from "react";
import styled from "styled-components";
import { Draggable } from "@hello-pangea/dnd";
import { MdEdit, MdDelete, MdAccessTime, MdFlag } from "react-icons/md";
import useUsers from "../../hooks/useUsers";

const CardContainer = styled.div`
  background: var(--bg-card);
  border-radius: var(--radius);
  padding: 16px;
  margin-bottom: 12px;
  box-shadow: var(--shadow-sm);
  border: 1px solid var(--border);
  cursor: grab;
  transition: var(--transition);
  position: relative;
  
  &:hover {
    border-color: var(--primary);
    box-shadow: var(--shadow);
    transform: translateY(-2px);
  }

  /* Style when dragging */
  background: ${props => props.isDragging ? "var(--bg-hover)" : "var(--bg-card)"};
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
`;

const Title = styled.h4`
  font-size: 15px;
  font-weight: 600;
  margin: 0;
  color: var(--text-primary);
  line-height: 1.4;
`;

const Actions = styled.div`
  display: flex;
  gap: 4px;
  opacity: 0;
  transition: opacity 0.2s;

  ${CardContainer}:hover & {
    opacity: 1;
  }
`;

const ActionButton = styled.button`
  background: transparent;
  border: none;
  color: var(--text-secondary);
  cursor: pointer;
  padding: 4px;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;

  &:hover {
    background: var(--bg-surface);
    color: var(--text-primary);
  }

  &.delete:hover {
    color: var(--error);
    background: rgba(239, 68, 68, 0.1);
  }
`;

const Description = styled.p`
  font-size: 13px;
  color: var(--text-secondary);
  margin: 0 0 12px 0;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  border-top: 1px solid var(--border);
  padding-top: 12px;
`;

const PriorityBadge = styled.span`
  font-size: 11px;
  padding: 2px 8px;
  border-radius: 12px;
  font-weight: 600;
  text-transform: uppercase;
  display: flex;
  align-items: center;
  gap: 4px;
  
  ${({ priority }) => {
    switch (priority) {
      case 'high': return `background: rgba(239, 68, 68, 0.1); color: #ef4444;`;
      case 'medium': return `background: rgba(245, 158, 11, 0.1); color: #f59e0b;`;
      case 'low': return `background: rgba(16, 185, 129, 0.1); color: #10b981;`;
      default: return `background: var(--bg-surface); color: var(--text-secondary);`;
    }
  }}
`;

const DueDate = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: var(--text-secondary);
`;

const AssigneeAvatar = styled.div`
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background: var(--primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 10px;
  font-weight: 700;
  border: 2px solid var(--bg-card);
  title: ${props => props.title};
`;

export default function TaskCard({ task, index, onEdit, onDelete }) {
  const { users } = useUsers();
  const assignee = users.find(u => u.id === task.assignee);
  const assigneeInitial = assignee?.email ? assignee.email[0].toUpperCase() : "?";

  return (
    <Draggable draggableId={task.id} index={index}>
      {(provided, snapshot) => (
        <CardContainer
          ref={provided.innerRef}
          {...provided.draggableProps}
          {...provided.dragHandleProps}
          isDragging={snapshot.isDragging}
          style={{ ...provided.draggableProps.style }}
        >
          <CardHeader>
            <Title>{task.title}</Title>
            <Actions>
              <ActionButton onClick={(e) => { e.stopPropagation(); onEdit(task); }}>
                <MdEdit size={14} />
              </ActionButton>
              <ActionButton className="delete" onClick={(e) => { e.stopPropagation(); onDelete(task.id); }}>
                <MdDelete size={14} />
              </ActionButton>
            </Actions>
          </CardHeader>

          {task.description && <Description>{task.description}</Description>}

          <MetaRow>
            <div style={{ display: "flex", gap: "8px" }}>
              {task.priority && (
                <PriorityBadge priority={task.priority}>
                  <MdFlag size={12} /> {task.priority}
                </PriorityBadge>
              )}
              {task.dueDate && (
                <DueDate>
                  <MdAccessTime size={12} />
                  {new Date(task.dueDate).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                </DueDate>
              )}
            </div>

            {assignee && (
              <AssigneeAvatar title={assignee.email}>
                {assigneeInitial}
              </AssigneeAvatar>
            )}
          </MetaRow>
        </CardContainer>
      )}
    </Draggable>
  );
}
