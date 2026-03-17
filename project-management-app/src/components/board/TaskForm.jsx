// src/components/board/TaskForm.jsx
import React, { useState, useEffect } from "react";
import styled from "styled-components";
import Button from "../ui/Button";
import Input from "../ui/Input";
import useUsers from "../../hooks/useUsers";

const FormContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const SelectGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
`;

const Select = styled.select`
  padding: 10px 12px;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background: var(--bg-surface);
  color: var(--text-primary);
  font-size: 14px;
  outline: none;
  transition: var(--transition);

  &:focus {
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
  }
`;

const Row = styled.div`
  display: flex;
  gap: 16px;
  
  & > * {
    flex: 1;
  }
`;

export default function TaskForm({ initialData, onSubmit, onCancel }) {
    const { users } = useUsers();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        priority: "medium",
        dueDate: "",
        assignee: "",
        ...initialData
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.title.trim()) return;
        onSubmit(formData);
    };

    return (
        <form onSubmit={handleSubmit}>
            <FormContainer>
                <Input
                    label="Task Title"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="e.g. Design Homepage"
                    autoFocus
                    required
                />

                <Input
                    label="Description"
                    name="description"
                    as="textarea"
                    rows={3}
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Add details..."
                />

                <Row>
                    <SelectGroup>
                        <Label>Priority</Label>
                        <Select name="priority" value={formData.priority} onChange={handleChange}>
                            <option value="low">Low</option>
                            <option value="medium">Medium</option>
                            <option value="high">High</option>
                        </Select>
                    </SelectGroup>

                    <SelectGroup>
                        <Label>Due Date</Label>
                        <Input
                            type="date"
                            name="dueDate"
                            value={formData.dueDate}
                            onChange={handleChange}
                            style={{ margin: 0 }} // Override Input margin
                        />
                    </SelectGroup>
                </Row>

                <SelectGroup>
                    <Label>Assignee</Label>
                    <Select name="assignee" value={formData.assignee} onChange={handleChange}>
                        <option value="">Unassigned</option>
                        {users.map(user => (
                            <option key={user.id} value={user.id}>
                                {user.email} ({user.role})
                            </option>
                        ))}
                    </Select>
                </SelectGroup>

                <div style={{ display: "flex", gap: "12px", marginTop: "8px", justifyContent: "flex-end" }}>
                    <Button type="button" variant="secondary" onClick={onCancel}>
                        Cancel
                    </Button>
                    <Button type="submit">
                        {initialData ? "Save Changes" : "Create Task"}
                    </Button>
                </div>
            </FormContainer>
        </form>
    );
}
