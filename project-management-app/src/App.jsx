import React from "react";
import styled from "styled-components";
import { useSelector } from "react-redux";
import { DndProvider } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

import Navbar from "./components/Navbar.jsx";
import Sidebar from "./components/Sidebar.jsx";
import AppRouter from "./router/AppRouter.jsx";
import Notification from "./components/Notification.jsx";
import { ModalProvider } from "./context/ModalContext";

// Global Styles are imported in main.jsx via App.css

const AppContainer = styled.div`
  display: flex;
  flex-direction: column;
  height: 100vh;
  background: var(--bg-dark);
  color: var(--text-primary);
`;

const ContentWrapper = styled.div`
  display: flex;
  flex: 1;
  overflow: hidden; /* Prevent body scroll, let MainContent scroll */
`;

const MainContent = styled.main`
  flex: 1;
  overflow-y: auto;
  padding: 24px;
  position: relative;
  background: var(--bg-dark);
  
  /* Custom Scrollbar for Main Content */
  &::-webkit-scrollbar {
    width: 8px;
  }
  &::-webkit-scrollbar-track {
    background: transparent;
  }
  &::-webkit-scrollbar-thumb {
    background: var(--bg-card);
    border-radius: 4px;
  }
  &::-webkit-scrollbar-thumb:hover {
    background: var(--bg-hover);
  }
`;

export default function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <DndProvider backend={HTML5Backend}>
      <ModalProvider>
        <AppContainer>
          {isAuthenticated && <Navbar />}

          <ContentWrapper>
            {isAuthenticated && <Sidebar />}

            <MainContent>
              <AppRouter />
            </MainContent>
          </ContentWrapper>

          {isAuthenticated && <Notification />}
        </AppContainer>
      </ModalProvider>
    </DndProvider>
  );
}
