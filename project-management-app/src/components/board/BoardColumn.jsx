import React from "react";
import styled from "styled-components";
import { Droppable } from "@hello-pangea/dnd";
import TaskCard from "./TaskCard";
import { MdAdd } from "react-icons/md";
import Button from "../ui/Button";

const ColumnContainer = styled.div`
  background: var(--bg-surface);
  border-radius: var(--radius-lg);
  width: 300px;
  min-width: 300px;
  height: 100%;
  display: flex;
  flex-direction: column;
  border: 1px solid var(--border);
  max-height: calc(100vh - 140px); /* Adjust based on layout */
`;

const ColumnHeader = styled.div`
  padding: 16px;
  border-bottom: 1px solid var(--border);
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: rgba(255, 255, 255, 0.02);
`;

const Title = styled.h3`
  font-size: 16px;
  font-weight: 600;
  margin: 0;
  color: var(--text-primary);
  display: flex;
  align-items: center;
  gap: 8px;
`;

const Badge = styled.span`
  background: var(--bg-card);
  color: var(--text-secondary);
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 12px;
  font-weight: 500;
`;

const TaskList = styled.div`
  padding: 12px;
  flex: 1;
  overflow-y: auto;
  min-height: 100px;
  transition: background-color 0.2s ease;
  background: ${props => props.isDraggingOver ? "rgba(99, 102, 241, 0.05)" : "transparent"};

  /* Custom scrollbar */
  &::-webkit-scrollbar {
    width: 6px;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--bg-hover);
    border-radius: 3px;
  }
`;

const AddButtonWrapper = styled.div`
  padding: 12px;
  border-top: 1px solid var(--border);
`;

export default function BoardColumn({ board, tasks, onAddTask, onEditTask, onDeleteTask }) {
    return (
        <ColumnContainer>
            <ColumnHeader>
                <Title>
                    {board.name}
                    <Badge>{tasks.length}</Badge>
                </Title>
            </ColumnHeader>

            <Droppable droppableId={board.id}>
                {(provided, snapshot) => (
                    <TaskList
                        ref={provided.innerRef}
                        {...provided.droppableProps}
                        isDraggingOver={snapshot.isDraggingOver}
                    >
                        {tasks.map((task, index) => (
                            <TaskCard
                                key={task.id}
                                task={task}
                                index={index}
                                onEdit={onEditTask}
                                onDelete={onDeleteTask}
                            />
                        ))}
                        {provided.placeholder}
                    </TaskList>
                )}
            </Droppable>

            <AddButtonWrapper>
                <Button
                    variant="secondary"
                    fullWidth
                    onClick={() => onAddTask(board.id)}
                    style={{ justifyContent: 'flex-start', color: 'var(--text-secondary)' }}
                >
                    <MdAdd /> Add Task
                </Button>
            </AddButtonWrapper>
        </ColumnContainer>
    );
}
