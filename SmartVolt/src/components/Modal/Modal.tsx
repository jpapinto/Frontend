// components/Modal.tsx
import React from 'react';
import { createPortal } from 'react-dom';

interface ModalProps {
  isOpen: boolean;
  onClose?: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* 1. the dark overlay */}
      <div
        className="absolute inset-0 bg-black/20"
        onClick={onClose}
      />

      {/* 2. the actual modal content */}
      <div className="relative z-10 bg-white p-6 rounded-xl shadow-2xl max-w-md w-[90%] animate-fade-in">
        {children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;
