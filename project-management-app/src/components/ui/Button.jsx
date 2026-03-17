import React from "react";
import styled from "styled-components";
import { motion } from "framer-motion";

const StyledButton = styled(motion.button)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 20px;
  font-size: 14px;
  font-weight: 600;
  border-radius: var(--radius);
  border: none;
  cursor: pointer;
  transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  white-space: nowrap;
  letter-spacing: 0.3px;
  position: relative;
  overflow: hidden;
  
  /* Variants */
  background-color: ${({ variant }) =>
        variant === "secondary" ? "transparent" :
            variant === "danger" ? "var(--error)" :
                "var(--primary)"};
    
  color: ${({ variant }) =>
        variant === "secondary" ? "var(--text-secondary)" :
            "#ffffff"};

  border: ${({ variant }) =>
        variant === "secondary" ? "1px solid var(--border)" : "none"};

  &:hover {
    background-color: ${({ variant }) =>
        variant === "secondary" ? "var(--bg-hover)" :
            variant === "danger" ? "#dc2626" :
                "var(--primary-hover)"};
    
    color: ${({ variant }) =>
        variant === "secondary" ? "var(--text-primary)" : "#ffffff"};

    transform: translateY(-2px);
    box-shadow: ${({ variant }) =>
        variant === "secondary" ? "none" : "0 4px 12px rgba(99, 102, 241, 0.3)"};

    ${({ variant }) => variant === "danger" && `
      box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
    `}
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
  }

  /* Full Width */
  width: ${({ fullWidth }) => fullWidth ? "100%" : "auto"};
`;

export default function Button({
    children,
    variant = "primary",
    fullWidth = false,
    isLoading = false,
    disabled,
    ...props
}) {
    return (
        <StyledButton
            variant={variant}
            fullWidth={fullWidth}
            disabled={disabled || isLoading}
            whileTap={{ scale: 0.98 }}
            {...props}
        >
            {isLoading ? "Loading..." : children}
        </StyledButton>
    );
}
