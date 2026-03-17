import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useProjects from "../hooks/useProjects";
import useBoards from "../hooks/useBoards";
import useTasks from "../hooks/useTasks";
import ProjectCard from "../components/ProjectCard";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import { MdAdd } from "react-icons/md";

const DashboardContainer = styled.div`
  display: flex;
  flex-direction: column;
  gap: 32px;
`;

const Header = styled.div`
  margin-bottom: 8px;
`;

const WelcomeText = styled.h2`
  margin-bottom: 8px;
  span {
    color: var(--primary);
  }
`;

const SubText = styled.p`
  margin: 0;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
`;

const StatCard = styled.div`
  background: var(--bg-card);
  padding: 24px;
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow);
  border: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: var(--transition);

  &:hover {
    transform: translateY(-2px);
    border-color: var(--primary);
  }

  h3 {
    font-size: 14px;
    color: var(--text-secondary);
    font-weight: 500;
    margin: 0;
  }

  p {
    font-size: 32px;
    font-weight: 700;
    color: var(--text-primary);
    margin: 0;
  }
`;

const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  h3 {
    margin: 0;
  }
`;

const ProjectsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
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
  gap: 16px;
  
  p {
    margin: 0;
    max-width: 300px;
  }
`;

export default function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { projects = [], createProject } = useProjects();
  const { boards = [] } = useBoards();
  const { tasks = [] } = useTasks();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newProjectName, setNewProjectName] = useState("");

  const handleOpenProject = (project) => {
    if (!project?.id) return;
    navigate(`/project/${project.id}`);
  };

  const handleCreateProject = () => {
    if (!newProjectName.trim()) return;
    const newProject = createProject(newProjectName);
    setNewProjectName("");
    setIsModalOpen(false);
    navigate(`/project/${newProject.id}`);
  };

  return (
    <DashboardContainer>
      {/* Header */}
      <Header>
        <WelcomeText>
          Welcome back, <span>{user?.name || "User"}</span>
        </WelcomeText>
        <SubText>Here's what's happening with your projects today.</SubText>
      </Header>

      {/* Stats Section */}
      <StatsGrid>
        <StatCard>
          <h3>Total Projects</h3>
          <p>{Array.isArray(projects) ? projects.length : 0}</p>
        </StatCard>
        <StatCard>
          <h3>Total Boards</h3>
          <p>{Array.isArray(boards) ? boards.length : 0}</p>
        </StatCard>
        <StatCard>
          <h3>Total Tasks</h3>
          <p>{Array.isArray(tasks) ? tasks.length : 0}</p>
        </StatCard>
      </StatsGrid>

      {/* Projects Section */}
      <div>
        <SectionHeader>
          <h3>Ongoing Projects</h3>
          <Button onClick={() => setIsModalOpen(true)}>
            <MdAdd size={20} /> New Project
          </Button>
        </SectionHeader>

        <ProjectsGrid>
          {Array.isArray(projects) && projects.length > 0 ? (
            projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpen={() => handleOpenProject(project)}
              />
            ))
          ) : (
            <div style={{ gridColumn: "1 / -1" }}>
              <EmptyState>
                <p>You haven't created any projects yet. Start by creating a new project to manage your tasks.</p>
                <Button variant="secondary" onClick={() => setIsModalOpen(true)}>
                  Create your first project
                </Button>
              </EmptyState>
            </div>
          )}
        </ProjectsGrid>
      </div>

      {/* Create Project Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Project"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateProject}>Create Project</Button>
          </>
        }
      >
        <Input
          label="Project Name"
          placeholder="e.g. Website Redesign"
          value={newProjectName}
          onChange={(e) => setNewProjectName(e.target.value)}
          autoFocus
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleCreateProject();
          }}
        />
      </Modal>
    </DashboardContainer>
  );
}