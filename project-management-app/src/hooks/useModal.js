// src/hooks/useModal.js
import { useState } from "react";

export default function useModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [payload, setPayload] = useState(null);

  const openModal = (data = null) => {
    setPayload(data);
    setIsOpen(true);
  };

  const closeModal = () => {
    setPayload(null);
    setIsOpen(false);
  };

  return { isOpen, openModal, closeModal, payload };
}

