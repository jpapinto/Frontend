import React from "react";
import { Modal } from "..";

interface ActionModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  actions: React.ReactNode; // Can be a button group or any React elements
  onCancel: () => void;
  inputs?: React.ReactNode[]; // Optional inputs for the modal
}

const ActionModal: React.FC<ActionModalProps> = ({
  isOpen,
  title,
  message,
  actions,
  onCancel,
  inputs = [],
}) => {
  return (
    <Modal isOpen={isOpen} onClose={onCancel}>
      <div className="p-6" data-testid="action-modal">
        <h2 className="text-4xl font-bold mb-4">{title}</h2>
        <p className="text-xl text-gray-700 mb-6">{message}</p>
        {inputs.length > 0 && (
          <div className="flex flex-col gap-4 mb-6">
            {inputs.map((input, index) => (
              <div key={index} className="w-full">
                {input}
              </div>
            ))}
          </div>
        )}
        <div className="flex justify-end gap-4">{actions}</div>
      </div>
    </Modal>
  );
};

export default ActionModal;
