// src/context/ModalContext.js
import { createContext, useContext } from "react";
import useModal from "../hooks/useModal";

const ModalContext = createContext(null);

export function ModalProvider({ children }) {
  const modal = useModal();

  return (
    <ModalContext.Provider value={modal}>
      {children}
    </ModalContext.Provider>
  );
}

export function useModalContext() {
  return useContext(ModalContext);
}
