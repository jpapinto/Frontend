import React from 'react';
import { Modal } from '../../components';

interface ConfirmationModalProps {
isOpen: boolean;
message: string;
onConfirm: () => void;
onCancel: () => void;
}

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  message,
  onConfirm,
  onCancel,
}) => (
  <Modal isOpen={isOpen} onClose={onCancel}>
    <p className="mb-4 text-center">{message}</p>
    <div className="flex justify-center space-x-4">
      <button
        className="px-4 py-2 bg-green-primary text-white rounded hover:bg-green-primary-hover"
        onClick={onConfirm}
      >
        Confirm
      </button>
      <button
        className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        onClick={onCancel}
      >
        Cancel
      </button>
    </div>
  </Modal>
);

export default ConfirmationModal;
