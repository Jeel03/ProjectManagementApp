import React, { useState } from "react";
import { motion } from "framer-motion";
import { NavLink, useNavigate, useLocation } from "react-router-dom";
import styled from "styled-components";
import {
  MdDashboard,
  MdViewKanban,
  MdSettings,
  MdChevronLeft,
  MdChevronRight,
  MdChecklist
} from "react-icons/md";
import useProjects from "../hooks/useProjects.js";

const SidebarContainer = styled(motion.aside)`
  background: var(--bg-surface);
  border-right: 1px solid var(--border);
  height: 100vh;
  display: flex;
  flex-direction: column;
  position: sticky;
  top: 0;
  overflow: visible;
  z-index: 50;
  box-shadow: 4px 0 24px rgba(0,0,0,0.08);
`;

const SidebarInner = styled.div`
  display: flex;
  flex-direction: column;
  padding: 20px 16px;
  height: 100%;
  overflow-y: auto;
  overflow-x: hidden;

  /* Hide scrollbar but keep scrollable */
  &::-webkit-scrollbar {
    width: 4px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--bg-card);
    border-radius: 4px;
  }
`;

const ToggleButton = styled.button`
  background: var(--bg-surface);
  border: 1px solid var(--border-light);
  color: var(--text-secondary);
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  position: absolute;
  top: 32px;
  right: -14px;
  z-index: 100;
  transition: all 0.25s ease;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(99, 102, 241, 0.08);
  backdrop-filter: blur(8px);
  padding: 0;
  line-height: 0;

  svg {
    width: 18px;
    height: 18px;
    flex-shrink: 0;
  }

  &:hover {
    background: var(--primary);
    color: white;
    border-color: var(--primary);
    transform: scale(1.12);
    box-shadow: 0 4px 12px rgba(99, 102, 241, 0.35);
  }

  &:active {
    transform: scale(0.95);
  }
`;

const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 60px;
`;

const StyledNavLink = styled(NavLink)`
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 12px 16px;
  border-radius: var(--radius-lg);
  color: var(--text-muted);
  font-weight: 500;
  font-size: 15px;
  transition: var(--transition);
  position: relative;
  overflow: hidden;

  /* Hover effect */
  &:hover {
    background: var(--bg-hover);
    color: var(--text-primary);
    transform: translateX(4px);
  }

  /* Active state */
  &.active {
    background: linear-gradient(90deg, rgba(99, 102, 241, 0.15), rgba(99, 102, 241, 0.05));
    color: var(--primary);
    font-weight: 600;
    
    &::before {
      content: "";
      position: absolute;
      left: 0;
      top: 0;
      bottom: 0;
      width: 4px;
      background: var(--primary);
      border-radius: 0 4px 4px 0;
    }
  }
`;

const IconWrapper = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 22px;
  min-width: 24px;
  height: 24px;
`;

const Label = styled(motion.span)`
  white-space: nowrap;
`;

export default function Sidebar() {
  const [open, setOpen] = useState(true);
  const { selectedProjectId } = useProjects();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", icon: <MdDashboard />, path: "/dashboard" },
    { name: "Boards", icon: <MdViewKanban />, path: "/boards" },
    { name: "Tasks", icon: <MdChecklist />, path: "/tasks" },
    { name: "Settings", icon: <MdSettings />, path: "/settings" },
  ];

  // Helper to determine active state manually for special items
  const isActive = (path) => location.pathname.startsWith(path);

  const handleNavigation = (item) => {
    if (item.name === "Boards") {
      if (selectedProjectId) navigate(`/project/${selectedProjectId}`);
      else navigate("/boards");
    } else if (item.name === "Tasks") {
      if (selectedProjectId) navigate(`/project/${selectedProjectId}/tasks`);
      else navigate("/tasks");
    } else {
      navigate(item.path);
    }
  };

  return (
    <SidebarContainer
      initial={{ width: 260 }}
      animate={{ width: open ? 260 : 80 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1.0] }}
    >
      <ToggleButton onClick={() => setOpen(!open)}>
        {open ? <MdChevronLeft /> : <MdChevronRight />}
      </ToggleButton>

      <SidebarInner>
        <NavList>
          {menuItems.map((item) => {
            const active = isActive(item.path);

            return (
              <StyledNavLink
                key={item.name}
                to={item.path}
                className={active ? "active" : ""}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavigation(item);
                }}
                title={!open ? item.name : ""}
              >
                <IconWrapper style={{ color: active ? "var(--primary)" : "inherit" }}>
                  {item.icon}
                </IconWrapper>
                {open && (
                  <Label
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2, delay: 0.1 }}
                  >
                    {item.name}
                  </Label>
                )}
              </StyledNavLink>
            );
          })}
        </NavList>
      </SidebarInner>
    </SidebarContainer>
  );
}

