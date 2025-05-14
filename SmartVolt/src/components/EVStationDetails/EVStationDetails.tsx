import React from "react";

interface EVStationDetailsProps {
  stationName: string;
  chargingSpeed: string;
  power: string;
  address: string;
}

const EVStationDetails: React.FC<EVStationDetailsProps> = ({
  stationName,
  chargingSpeed,
  power,
  address,
}) => {
  return (
    <div className="flex flex-col">
      <h2 className="text-3xl font-bold mb-4">{stationName}</h2>

      <div className="text-xl">
        <div className="flex flex-wrap gap-x-6 mb-1">
          <div>
            <span className="text-neutral-700 font-bold">Charging Speed:</span>{" "}
            <span className="text-neutral-700">{chargingSpeed}</span>
          </div>

          <div>
            <span className="text-neutral-700 font-bold">Power:</span>{" "}
            <span className="text-neutral-700">{power}</span>
          </div>
        </div>

        <div>
          <span className="text-neutral-700 font-bold">Address:</span>{" "}
          <span className="text-neutral-700">{address}</span>
        </div>
      </div>
    </div>
  );
};

export default EVStationDetails;
