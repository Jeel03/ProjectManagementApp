import React from "react";
import styled from "styled-components";

const InputWrapper = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
  width: 100%;
  margin-bottom: 12px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: 500;
  color: var(--text-secondary);
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 10px 12px;
  border-radius: var(--radius);
  border: 1px solid var(--border);
  background-color: var(--bg-card);
  color: var(--text-primary);
  font-size: 14px;
  transition: var(--transition);

  &:focus {
    outline: none;
    border-color: var(--primary);
    box-shadow: 0 0 0 2px rgba(99, 102, 241, 0.2);
  }

  &::placeholder {
    color: var(--text-muted);
  }
`;

const ErrorText = styled.span`
  color: var(--error);
  font-size: 12px;
`;

export default function Input({ label, error, ...props }) {
    return (
        <InputWrapper>
            {label && <Label>{label}</Label>}
            <StyledInput {...props} />
            {error && <ErrorText>{error}</ErrorText>}
        </InputWrapper>
    );
}
