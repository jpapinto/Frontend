import { useState } from "react";
import ActionModal from "./ActionModal";

interface AddChargingSlotModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (stationData: { price: number; speed: string }) => void;
}

const AddChargingSlotModal: React.FC<AddChargingSlotModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [price, setPrice] = useState<number>(0);
  const [speed, setSpeed] = useState<string>("");

  const isFormValid = price > 0 && speed.trim() !== "";

  const handleConfirmAddChargingSlot = () => {
    if (isFormValid) {
      onConfirm({ price, speed });
      // Reset form fields after successful submission
      setPrice(0);
      setSpeed("");
    }
  };

  return (
    <ActionModal
      isOpen={isOpen}
      title="Station Management"
      message="Add new charging slot."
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
            data-testid="confirm-add-slot-button"
            onClick={handleConfirmAddChargingSlot}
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
        <label key="price" className="block">
          <span className="block text-sm font-medium text-gray-500 mb-2">
            Price per kWh
          </span>
          <input
            data-testid="add-slot-price-input"
            value={price}
            type="number"
            onChange={(e) => setPrice(parseFloat(e.target.value))}
            className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </label>,
        <label key="speed" className="block">
          <span className="block text-sm font-medium text-gray-500 mb-2">
            Charging Speed
          </span>
          <select
            data-testid="add-slot-speed-select"
            value={speed}
            onChange={(e) => setSpeed(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
          >
            <option value="">Select Speed</option>
            <option value="slow">Slow</option>
            <option value="medium">Medium</option>
            <option value="fast">Fast</option>
          </select>
        </label>,
      ]}
    />
  );
};

export default AddChargingSlotModal;
