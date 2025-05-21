import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MainLayout, ChargingDetails, WarningModal } from "../components";
import unlockImage from "../assets/images/unlock.png";

// Helper function to convert "HH:MM:SS" to seconds
const parseTimeStringToSeconds = (timeStr: string): number => {
  const [hh, mm, ss] = timeStr.split(":").map(Number);
  return hh * 3600 + mm * 60 + ss;
};

export default function ServiceChargingSessionPage() {
  const navigate = useNavigate();
  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);
  const [warningMessage, setWarningMessage] = useState(
    "Charging Completed."
  );

  const elapsedTime = "00:32:45";
  const totalDuration = "00:30:00";

  useEffect(() => {
    const elapsed = parseTimeStringToSeconds(elapsedTime);
    const total = parseTimeStringToSeconds(totalDuration);

    if (elapsed >= total) {
      setIsWarningModalOpen(true);
    }
  }, [elapsedTime, totalDuration]);

  const handleCloseWarningModal = () => {
    setIsWarningModalOpen(false);
    navigate("/service/stations-map");
  };

  return (
    <>
      <MainLayout>
        <div className="grid grid-cols-12 gap-8 mx-16 min-h-screen">
          {/* Left Section - 6/12 width */}
          <div className="col-span-6 mt-6">
            <ChargingDetails
              title="Charging Session"
              stationName="Central Plaza Charging Station"
              startTime="April 10, 2024, 10:00 AM"
              elapsedTime={elapsedTime}
              totalDuration={totalDuration}
              energyDelivered="14.2"
            />
          </div>

          {/* Vertical Divider */}
          <div className="col-span-1 flex justify-center">
            <div className="border-l border-gray-300 rounded-full h-full"></div>
          </div>

          {/* Right Section - 5/12 width */}
          <div className="col-span-5 flex flex-col items-center mt-6 space-y-6">
            <img
              src={unlockImage}
              alt="Placeholder"
              className="max-w-[75%] max-h-[75%] object-contain"
            />
          </div>
        </div>
      </MainLayout>

      {/* Render warning modal */}
      {isWarningModalOpen && (
        <WarningModal
          isOpen={isWarningModalOpen}
          message={warningMessage}
          onClose={handleCloseWarningModal}
        />
      )}
    </>
  );
}
