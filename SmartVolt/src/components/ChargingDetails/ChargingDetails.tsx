import React from "react";
import { ProgressBar } from "..";

// Utility to convert "HH:MM:SS" to seconds
const parseTimeStringToSeconds = (timeStr: string): number => {
  const [hh, mm, ss] = timeStr.split(":").map(Number);
  return hh * 3600 + mm * 60 + ss;
};

interface ChargingDetailsProps {
  title: string;
  stationName: string;
  startTime: string;
  elapsedTime: string;
  totalDuration: string;
  energyDelivered: string;
}

const ChargingDetails: React.FC<ChargingDetailsProps> = ({
  title,
  stationName,
  startTime,
  elapsedTime,
  totalDuration,
  energyDelivered,
}) => {
  const elapsedSeconds = parseTimeStringToSeconds(elapsedTime);
  const totalSeconds = parseTimeStringToSeconds(totalDuration);

  return (
    <div className="bg-white p-6 max-w-xl mx-auto">
      <h2 className="text-4xl font-bold text-center">{title}</h2>

      <div className="flex justify-center">
        <h3 className="w-3/4 text-2xl items-center text-center text-gray-600 mt-2 border-b pb-2">
            {stationName}
        </h3>
      </div>

      <div className="flex justify-between mt-6">
        <span className="text-xl text-gray-700 font-bold">Start Time</span>
        {new Date(startTime).toLocaleString(undefined, {
          year: "numeric",
          month: "short",
          day: "2-digit",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        })}
      </div>

      <hr className="border-gray-300 mt-2 rounded-full" />

      <div className="flex justify-between mt-6">
        <span className="text-xl text-gray-700 font-bold">Elapsed Time</span>
        <span className="text-lg text-gray-700 font-semibold">{elapsedTime} </span>
      </div>

      <hr className="border-gray-300 mt-2 rounded-full" />

      <div className="flex justify-between mt-6 mb-4">
        <span className="text-xl text-gray-700 font-bold">Energy Delivered</span>
        <span className="text-lg text-gray-700 font-semibold">{energyDelivered} kWh</span>
      </div>

      <ProgressBar
        elapsedTimeInSeconds={elapsedSeconds}
        totalDurationInSeconds={totalSeconds}
      />

      <hr className="border-gray-300 mt-2 mb-2 rounded-full" />
    </div>
  );
};

export default ChargingDetails;
