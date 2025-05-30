import { useState } from "react";
import ActionModal from "./ActionModal";

interface AddStationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (stationData: {
    name: string;
    address: string;
    latitude: number;
    longitude: number;
  }) => void;
}

const AddStationModal: React.FC<AddStationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
}) => {
  const [name, setName] = useState("");
  const [latitude, setLatitude] = useState("");
  const [longitude, setLongitude] = useState("");
  const [address, setAddress] = useState("");

  const isFormValid =
    name.trim() !== "" &&
    address.trim() !== "" &&
    latitude.trim() !== "" &&
    longitude.trim() !== "" &&
    !isNaN(parseFloat(latitude)) &&
    !isNaN(parseFloat(longitude));

  const handleConfirmAddStation = () => {
    if (isFormValid) {
      onConfirm({
        name,
        address,
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
      });
      // Reset form fields after successful submission
      setName("");
      setAddress("");
      setLatitude("");
      setLongitude("");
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
            data-testid="confirm-add-station"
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
            data-testid="add-station-name"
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
          data-testid="add-station-address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
        />
      </label>,

        <label key="latitude" className="block">
          <span className="block text-sm font-medium text-gray-500 mb-2">
            Latitude
          </span>
          <input
            data-testid="add-station-latitude"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </label>,
        <label key="longitude" className="block">
          <span className="block text-sm font-medium text-gray-500 mb-2">
            Longitude
          </span>
          <input
            data-testid="add-station-longitude"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200"
          />
        </label>,
      ]}
    />
  );
};

export default AddStationModal;
