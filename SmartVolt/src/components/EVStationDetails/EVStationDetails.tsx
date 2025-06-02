import React from "react";

interface EVStationDetailsProps {
  stationName: string;
  chargingSpeeds: { label: string; power: string }[];
  selectedChargingSpeed: string;
  setSelectedChargingSpeed: (speed: string) => void;
  address: string;
}

const EVStationDetails: React.FC<EVStationDetailsProps> = ({
  stationName,
  chargingSpeeds,
  selectedChargingSpeed,
  setSelectedChargingSpeed,
  address,
}) => {
  const selectedOption = chargingSpeeds.find(s => s.label === selectedChargingSpeed);

  return (
    <div className="flex flex-col">
      <h2 className="text-3xl font-bold mb-4" data-testid="stationName">{stationName}</h2>

      <div className="text-xl space-y-4">
        <div className="flex items-center gap-4">
          <span className="font-bold text-neutral-700" data-testid="chargingSpeedLabel">Charging Speed:</span>
          <select
            className="border rounded px-3 py-1"
            value={selectedChargingSpeed}
            onChange={(e) => setSelectedChargingSpeed(e.target.value)}
            data-testid="chargingSpeedSelect"
          >
            {chargingSpeeds.map((speed) => (
              <option key={speed.label} value={speed.label}>
                {speed.label}
              </option>
            ))}
          </select>
        </div>

        <div data-testid="powerValue">
          <span className="font-bold text-neutral-700">Power:</span>{" "}
          <span className="text-neutral-700">{selectedOption?.power}</span>
        </div>

        <div data-testid="addressValue">
          <span className="font-bold text-neutral-700">Address:</span>{" "}
          <span className="text-neutral-700">{address}</span>
        </div>
      </div>
    </div>
  );
};

export default EVStationDetails;

