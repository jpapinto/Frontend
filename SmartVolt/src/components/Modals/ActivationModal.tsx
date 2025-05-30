import ActionModal from "./ActionModal";

interface ActivationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

const ActivationModal: React.FC<ActivationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const handleConfirmActivation = () => {
    onConfirm();
  };

  return (
    <ActionModal
      isOpen={isOpen}
      title="Activate Charging Station"
      message="Activating this charging station will make it available for use."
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
            data-testid="confirm-activation-button"
            onClick={handleConfirmActivation}
            className="px-4 py-2 text-lg rounded-md bg-blue-primary text-white hover:bg-blue-primary-hover cursor-pointer"
          >
            Confirm
          </button>
        </>
      }
    />
  );
};

export default ActivationModal;
