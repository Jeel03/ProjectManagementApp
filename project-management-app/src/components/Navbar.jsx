// src/components/Navbar.jsx
import React, { useState } from "react";
import styled from "styled-components";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MdLogout, MdPerson, MdSearch } from "react-icons/md";
import { logout, resetAllUserData } from "../store/slices/authSlice.js";
import Input from "./ui/Input"; // Assuming Input component is reusable

const NavbarContainer = styled.header`
  height: 70px;
  background: var(--bg-surface);
  border-bottom: 1px solid var(--border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 32px;
  position: sticky;
  top: 0;
  z-index: 40;
  box-shadow: var(--shadow-sm);
`;

const Logo = styled.div`
  font-size: 24px;
  font-weight: 800;
  background: linear-gradient(135deg, var(--primary), var(--primary-light));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
`;

const MiddleSection = styled.div`
  flex: 1;
  max-width: 500px;
  margin: 0 40px;
  position: relative;
`;

const SearchWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;

  svg {
    position: absolute;
    left: 12px;
    color: var(--text-secondary);
    font-size: 20px;
  }

  input {
    width: 100%;
    background: var(--bg-dark);
    border: 1px solid var(--border);
    padding: 10px 12px 10px 40px;
    border-radius: var(--radius-lg);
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
  }
`;

const RightSection = styled.div`
  display: flex;
  align-items: center;
  gap: 20px;
`;

const Greeting = styled.span`
  font-size: 14px;
  color: var(--text-secondary);
  font-weight: 500;

  strong {
    color: var(--text-primary);
  }
`;

const ProfileContainer = styled.div`
  position: relative;
`;

const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(135deg, var(--primary), var(--primary-hover));
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: 18px;
  cursor: pointer;
  border: 2px solid var(--border);
  transition: var(--transition);
  box-shadow: var(--shadow-sm);

  &:hover {
    border-color: var(--primary-light);
    transform: scale(1.05);
  }
`;

const Dropdown = styled(motion.div)`
  position: absolute;
  top: 52px;
  right: 0;
  width: 200px;
  background: var(--bg-surface);
  border: 1px solid var(--border);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
  padding: 8px;
  z-index: 100;
`;

const DropdownItem = styled.button`
  width: 100%;
  background: transparent;
  border: none;
  color: var(--text-secondary);
  padding: 10px 12px;
  text-align: left;
  font-size: 14px;
  border-radius: var(--radius);
  display: flex;
  align-items: center;
  gap: 10px;
  transition: var(--transition);
  cursor: pointer;

  &:hover {
    background: var(--bg-hover);
    color: var(--text-primary);
  }
  
  &.danger {
    color: var(--error);
    &:hover {
      background: rgba(239, 68, 68, 0.1);
    }
  }
`;

const UserInfo = styled.div`
  padding: 8px 12px;
  border-bottom: 1px solid var(--border);
  margin-bottom: 8px;
  
  p {
    margin: 0;
    font-size: 14px;
    font-weight: 600;
    color: var(--text-primary);
  }
  
  span {
    font-size: 12px;
    color: var(--text-muted);
  }
`;

export default function Navbar() {
  const { user, isAuthenticated } = useSelector((state) => state.auth);
  const projects = useSelector((state) => state.projects.list);
  const boards = useSelector((state) => state.boards.list);
  const tasks = useSelector((state) => state.tasks.list);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [showDropdown, setShowDropdown] = useState(false);

  // Search State
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState({ projects: [], boards: [], tasks: [] });
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(resetAllUserData());
    navigate("/login");
  };

  const handleSearch = (e) => {
    const query = e.target.value;
    setSearchQuery(query);

    if (query.trim() === "") {
      setSearchResults({ projects: [], boards: [], tasks: [] });
      setShowSearchDropdown(false);
      return;
    }

    const lowerQuery = query.toLowerCase();

    const matchedProjects = projects.filter(p => p.name.toLowerCase().includes(lowerQuery));
    const matchedBoards = boards.filter(b => b.name.toLowerCase().includes(lowerQuery));
    const matchedTasks = tasks.filter(t => t.title.toLowerCase().includes(lowerQuery));

    setSearchResults({ projects: matchedProjects, boards: matchedBoards, tasks: matchedTasks });
    setShowSearchDropdown(true);
  };

  const handleNavigate = (type, item) => {
    setShowSearchDropdown(false);
    setSearchQuery("");

    if (type === "project") {
      navigate(`/project/${item.id}`);
    } else if (type === "board") {
      navigate(`/project/${item.projectId}`); // Navigate to project, board selection might be needed
    } else if (type === "task") {
      // Navigate to project/board and open task modal ideally, but for now just go to tasks page or project
      navigate(`/project/${item.projectId}`);
    }
  };

  const avatarLetter = user?.email ? user.email[0].toUpperCase() : "?";

  return (
    <NavbarContainer>
      <Logo onClick={() => navigate("/dashboard")}>
        <span>ZeeFlow</span>
      </Logo>

      <MiddleSection>
        <SearchWrapper>
          <MdSearch />
          <input
            type="text"
            placeholder="Search projects, tasks, or boards..."
            value={searchQuery}
            onChange={handleSearch}
            onFocus={() => searchQuery && setShowSearchDropdown(true)}
            onBlur={() => setTimeout(() => setShowSearchDropdown(false), 200)} // Delay to allow click
          />

          <AnimatePresence>
            {showSearchDropdown && (
              (searchResults.projects.length > 0 || searchResults.boards.length > 0 || searchResults.tasks.length > 0) && (
                <Dropdown
                  style={{ top: "45px", width: "100%", maxHeight: "300px", overflowY: "auto", right: "auto", left: 0 }}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                >
                  {searchResults.projects.length > 0 && (
                    <>
                      <UserInfo><p>Projects</p></UserInfo>
                      {searchResults.projects.map(p => (
                        <DropdownItem key={p.id} onClick={() => handleNavigate("project", p)}>
                          {p.name}
                        </DropdownItem>
                      ))}
                    </>
                  )}

                  {searchResults.boards.length > 0 && (
                    <>
                      <UserInfo><p>Boards</p></UserInfo>
                      {searchResults.boards.map(b => (
                        <DropdownItem key={b.id} onClick={() => handleNavigate("board", b)}>
                          {b.name}
                        </DropdownItem>
                      ))}
                    </>
                  )}

                  {searchResults.tasks.length > 0 && (
                    <>
                      <UserInfo><p>Tasks</p></UserInfo>
                      {searchResults.tasks.map(t => (
                        <DropdownItem key={t.id} onClick={() => handleNavigate("task", t)}>
                          {t.title}
                        </DropdownItem>
                      ))}
                    </>
                  )}
                </Dropdown>
              )
            )}
          </AnimatePresence>
        </SearchWrapper>
      </MiddleSection>

      <RightSection>
        {isAuthenticated && (
          <>
            <Greeting>
              Welcome back, <strong>{user?.name || "User"}</strong>
            </Greeting>

            <ProfileContainer>
              <Avatar onClick={() => setShowDropdown(!showDropdown)}>
                {avatarLetter}
              </Avatar>

              <AnimatePresence>
                {showDropdown && (
                  <Dropdown
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.2 }}
                  >
                    <UserInfo>
                      <p>{user?.name || "User"}</p>
                      <span>{user?.email}</span>
                    </UserInfo>

                    <DropdownItem onClick={() => navigate("/settings")}>
                      <MdPerson /> Profile
                    </DropdownItem>

                    <DropdownItem className="danger" onClick={handleLogout}>
                      <MdLogout /> Logout
                    </DropdownItem>
                  </Dropdown>
                )}
              </AnimatePresence>
            </ProfileContainer>
          </>
        )}
      </RightSection>
    </NavbarContainer>
  );
}
