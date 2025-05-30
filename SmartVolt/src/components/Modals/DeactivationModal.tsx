import { useState } from "react";
import ActionModal from "./ActionModal";

interface DeactivationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (reason: string) => void;
}

const DeactivationModal: React.FC<DeactivationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [reason, setReason] = useState("");

  const isFormValid = reason.trim() !== "";

  const handleConfirmDeactivation = () => {
    if (isFormValid) {
      onConfirm(reason);
      setReason(""); // Reset the reason after confirmation
    }
  };

  return (
    <ActionModal
      isOpen={isOpen}
      title="Deactivate Charging Station"
      message="Provide a reason for deactivating this charging station."
      onCancel={onClose}
      actions={
        <>
          <button
            onClick={onClose}
            className="cursor-pointer px-4 py-2 bg-gray-200 text-gray-800 text-lg rounded-md hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            data-testid="confirm-deactivation-button"
            onClick={handleConfirmDeactivation}
            disabled={!isFormValid}
            className={`px-4 py-2 text-lg rounded-md ${
              isFormValid
                ? "bg-blue-primary text-white hover:bg-blue-primary-hover cursor-pointer"
                : "bg-gray-300 text-gray-500 cursor-not-allowed"
            }`}
          >
            Confirm
          </button>
        </>
      }
      inputs={[
        <label key="reason" className="block">
          <span className="block text-sm font-medium text-gray-500 mb-2">
            Reason for deactivation
          </span>
          <select
            data-testid="deactivation-reason-select"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            <option value="">Select a reason</option>
            <option value="maintenance">Maintenance</option>
            <option value="malfunction">Malfunction</option>
            <option value="other">Other</option>
          </select>
        </label>,
      ]}
    />
  );
};

export default DeactivationModal;
