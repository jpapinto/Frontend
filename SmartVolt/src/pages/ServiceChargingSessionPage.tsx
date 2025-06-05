import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MainLayout, ChargingDetails, WarningModal } from "../components";
import unlockImage from "../assets/images/unlock.png";
import { useAuth } from "../contexts/AuthContext";
import { getBooking } from "../api/api-consumer";
import type { Booking } from "../api/dto/dto";

const parseTimeStringToSeconds = (timeStr: string): number => {
  const [hh, mm, ss] = timeStr.split(":").map(Number);
  return (hh || 0) * 3600 + (mm || 0) * 60 + (ss || 0);
};

const formatSecondsToHHMMSS = (totalSeconds: number): string => {
  const hh = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const mm = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const ss = String(totalSeconds % 60).padStart(2, "0");
  return `${hh}:${mm}:${ss}`;
};

export default function ServiceChargingSessionPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { axiosInstance } = useAuth();
  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);
  const [warningMessage] = useState("Charging Completed.");
  const [booking, setBooking] = useState<Booking | null>(null);
  const [elapsedTime, setElapsedTime] = useState("00:00:00");

  // Get bookingId from navigation state
  const bookingId = location.state?.bookingId;

  // Fetch booking details
  useEffect(() => {
    if (bookingId) {
      getBooking(axiosInstance, bookingId)
      .then(setBooking)
      .catch((err) => {
        console.error("Error fetching booking details:", err);
        navigate("/service/stations-map");
      });
    }
  }, [bookingId, axiosInstance, navigate]);
  
  // Calculate elapsed time since booking startTime
  useEffect(() => {
    if (!booking?.startTime) return;

    const start = new Date(booking.startTime).getTime();
    const totalSeconds = 30 * 60; // 30 minutes

    const updateElapsed = () => {
      const now = Date.now();
      let diffSeconds = Math.max(0, Math.floor((now - start) / 1000));
      if (diffSeconds >= totalSeconds) {
        diffSeconds = totalSeconds;
        setIsWarningModalOpen(true);
      }
      setElapsedTime(formatSecondsToHHMMSS(diffSeconds));
    };

    updateElapsed(); // initial call

    // Only set interval if not completed
    if (elapsedTime !== formatSecondsToHHMMSS(totalSeconds)) {
      const interval = setInterval(updateElapsed, 1000);
      return () => clearInterval(interval);
    }
  }, [booking?.startTime]);

  const totalDuration = "00:30:00";
  const totalEnergy =
    booking?.slot?.power !== undefined
    ? booking.slot.power
    : 14.2;
    
    const elapsedSeconds = parseTimeStringToSeconds(elapsedTime);
    const totalSeconds = parseTimeStringToSeconds(totalDuration);
    const proportionalEnergy = ((elapsedSeconds / totalSeconds) * totalEnergy).toFixed(2);
    
  useEffect(() => {
    if (elapsedSeconds >= totalSeconds) {
      setIsWarningModalOpen(true);
    }
  }, [elapsedSeconds, totalSeconds]);

  const handleCloseWarningModal = () => {
    setIsWarningModalOpen(false);
    navigate("/service/stations-map");
  };
  
  return (
    <>
      <MainLayout>
        <div className="grid grid-cols-12 gap-8 mx-16 min-h-screen">
          <div className="col-span-6 mt-6">
            <ChargingDetails
              title="Charging Session"
              stationName={booking?.slot?.station?.name || "Central Plaza Charging Station"}
              startTime={booking?.startTime || "April 10, 2024, 10:00 AM"}
              elapsedTime={elapsedTime}
              totalDuration={totalDuration}
              energyDelivered={proportionalEnergy}
            />
          </div>
          <div className="col-span-1 flex justify-center">
            <div className="border-l border-gray-300 rounded-full h-full"></div>
          </div>
          <div className="col-span-5 flex flex-col items-center mt-6 space-y-6">
            <img
              src={unlockImage}
              alt="Placeholder"
              className="max-w-[75%] max-h-[75%] object-contain"
            />
          </div>
        </div>
      </MainLayout>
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