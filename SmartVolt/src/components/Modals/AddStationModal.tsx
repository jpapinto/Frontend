import { useState } from "react";
import ActionModal from "./ActionModal";

interface AddStationModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: (stationData: { name: string; address: string; speed: string }) => void;
  }
  
  const AddStationModal: React.FC<AddStationModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
  }) => {
    const [name, setName] = useState("");
    const [address, setAddress] = useState("");
    const [speed, setSpeed] = useState("");
  
    const isFormValid =
      name.trim() !== "" && address.trim() !== "" && speed.trim() !== "";
  
    const handleConfirmAddStation = () => {
      if (isFormValid) {
        onConfirm({ name, address, speed });
        // Reset form fields after successful submission
        setName("");
        setAddress("");
        setSpeed("");
      }
    };
  
    return (
      <ActionModal
        isOpen={isOpen}
        title="Station Management"
        message="Register new station."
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
              onClick={handleConfirmAddStation}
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
          <label key="name" className="block">
            <span className="block text-sm font-medium text-gray-500 mb-2">
              Name
            </span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </label>,
          <label key="address" className="block">
            <span className="block text-sm font-medium text-gray-500 mb-2">
              Address
            </span>
            <input
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
            />
          </label>,
          <label key="speed" className="block">
            <span className="block text-sm font-medium text-gray-500 mb-2">
              Charging Speed
            </span>
            <select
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
  
  export default AddStationModal;