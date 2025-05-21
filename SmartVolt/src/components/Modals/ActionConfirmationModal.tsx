import React from "react";
import { Modal } from "../../components";

interface ActionConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  actions: React.ReactNode; // Can be a button group or any React elements
  onCancel: () => void;
}

const ActionConfirmationModal: React.FC<ActionConfirmationModalProps> = ({
  isOpen,
  title,
  message,
  actions,
  onCancel,
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onCancel}>
      <div className="p-6">
        <h2 className="text-4xl font-bold mb-4">{title}</h2>
        <p className="text-lg text-gray-700 mb-6">{message}</p>
        <div className="flex justify-end gap-4">{actions}</div>
      </div>
    </Modal>
  );
};

export default ActionConfirmationModal;
