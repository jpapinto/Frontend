import React from 'react';
import { Modal } from '..';

interface WarningModalProps {
  isOpen: boolean;
  message: string;
  onClose: () => void;
}

const WarningModal: React.FC<WarningModalProps> = ({
  isOpen,
  message,
  onClose,
}) => (
  <Modal isOpen={isOpen} onClose={onClose}>
    <div data-testid="booking-warning-message"> 
      <p className="mb-4 text-center">{message}</p>
      {/* Center the button */}
      <div className="flex justify-center">
        <button
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          onClick={onClose}
        >
          Ok
        </button>
      </div>
    </div>
  </Modal>
);

export default WarningModal;
