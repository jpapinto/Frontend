import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { MainLayout, EVStationDetails, ScrollableOptionGrid, SimpleButton, ConfirmationModal, WarningModal  } from "../components";
import { useAuth } from "../contexts/AuthContext";
import { createBooking } from "../api";
import type { BookingRequest } from "../api";

const speedPriority: Record<string, number> = {
  "Slow": 1,
  "Medium": 2,
  "Fast": 3,
};


export default function ServiceBookingPage() {
  const SLOW_LABEL = "Slow";
  const MEDIUM_LABEL = "Medium";
  const FAST_LABEL = "Fast";
  const SLOW_CHARGING_POWER = "10 kW";
  const MEDIUM_CHARGING_POWER = "20 kW";
  const FAST_CHARGING_POWER = "30 kW";

  const { axiosInstance } = useAuth();
  const navigate = useNavigate();

  // Get the data from the previous page
  const location = useLocation();
  const chargingSpeedsSelected = location.state?.chargingSpeedsSelected ?? [];
  const fastestSpeed = [...chargingSpeedsSelected].sort((a, b) => speedPriority[b] - speedPriority[a])[0] ?? "Slow";
  const [selectedChargingSpeed, setSelectedChargingSpeed] = useState(fastestSpeed);
  console.log("Charging Speeds Selected:", chargingSpeedsSelected);

  const stationID = location.state?.stationID;
  console.log("Station ID:", stationID);

  const [selectedDateIndex, setSelectedDateIndex] = useState<number | null>(null);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number | null>(null);
  
  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

  // TODO: Get from the previous page: stationId, stationName, address, chargingSpeeds
  const stationName = "Central Plaza Charging Station";
  const address = "123 Main St, Springfield, IL";
  
  const systemChargingSpeeds = [
    { label: SLOW_LABEL, power: SLOW_CHARGING_POWER },
    { label: MEDIUM_LABEL, power: MEDIUM_CHARGING_POWER },
    { label: FAST_LABEL, power: FAST_CHARGING_POWER },
  ];

  const slotButtonsPerSpeed: Record<string, { firstLine: string; secondLine: boolean }[]> = {
    "Slow": [
      { firstLine: "9:00 AM", secondLine: true },
      { firstLine: "10:00 AM", secondLine: true },
      { firstLine: "11:00 AM", secondLine: false },
      { firstLine: "12:00 PM", secondLine: true },
      { firstLine: "1:00 PM", secondLine: false },
      { firstLine: "2:00 PM", secondLine: true },
      { firstLine: "3:00 PM", secondLine: false },
      { firstLine: "4:00 PM", secondLine: true },
      { firstLine: "5:00 PM", secondLine: false },
    ],
    "Medium": [
      { firstLine: "9:00 AM", secondLine: false },
      { firstLine: "9:30 AM", secondLine: true },
      { firstLine: "10:00 AM", secondLine: true },
      { firstLine: "10:30 AM", secondLine: false },
      { firstLine: "11:00 AM", secondLine: true },
      { firstLine: "11:30 AM", secondLine: false },
      { firstLine: "12:00 PM", secondLine: false },
      { firstLine: "12:30 PM", secondLine: false },
      { firstLine: "1:00 PM", secondLine: true },
      { firstLine: "1:30 PM", secondLine: false },
      { firstLine: "2:00 PM", secondLine: true },
      { firstLine: "2:30 PM", secondLine: false },
    ],
    "Fast": [
      { firstLine: "9:00 AM", secondLine: false },
      { firstLine: "11:00 AM", secondLine: true },
      { firstLine: "1:00 PM", secondLine: true },
      { firstLine: "3:00 PM", secondLine: false },
      { firstLine: "5:00 PM", secondLine: false },
      { firstLine: "7:00 PM", secondLine: true },
      { firstLine: "9:00 PM", secondLine: false },
      { firstLine: "11:00 PM", secondLine: true },
      { firstLine: "1:00 AM", secondLine: false },
      { firstLine: "3:00 AM", secondLine: true },
    ],
  };

  const slotButtons =
    chargingSpeedsSelected.includes(selectedChargingSpeed)
      ? slotButtonsPerSpeed[selectedChargingSpeed]
      : [];


  const dateButtons = [
    { firstLine: "Monday", secondLine: "May 12" },
    { firstLine: "Tuesday", secondLine: "May 13" },
    { firstLine: "Wednesday", secondLine: "May 14" },
    { firstLine: "Thursday", secondLine: "May 15" },
    { firstLine: "Friday", secondLine: "May 16" },
    { firstLine: "Saturday", secondLine: "May 17" },
    { firstLine: "Sunday", secondLine: "May 18" },
    { firstLine: "Monday", secondLine: "May 19" },
    { firstLine: "Tuesday", secondLine: "May 20" },
    { firstLine: "Wednesday", secondLine: "May 21" },
    { firstLine: "Thursday", secondLine: "May 22" },
    { firstLine: "Friday", secondLine: "May 23" },
    { firstLine: "Saturday", secondLine: "May 24" },
    { firstLine: "Sunday", secondLine: "May 25" },
    { firstLine: "Monday", secondLine: "May 26" },
    { firstLine: "Tuesday", secondLine: "May 27" },
    { firstLine: "Wednesday", secondLine: "May 28" },
    { firstLine: "Thursday", secondLine: "May 29" },
  ];

  const handleConfirmBooking = () => {
    if (selectedDateIndex === null || selectedSlotIndex === null) {
      setIsWarningModalOpen(true);
      return;
    }
    setIsConfirmationModalOpen(true);
  };

  const handleFinalConfirmation = () => {
    setIsConfirmationModalOpen(false);
    const selectedDate = dateButtons[selectedDateIndex!].secondLine; // e.g., "May 14"
    const selectedSlot = slotButtons[selectedSlotIndex!].firstLine;  // e.g., "11:00 AM"

    // Convert to correct format for the API
    const fullDateTimeString = `2025 ${selectedDate} ${selectedSlot}`;
    const dateObj = new Date(fullDateTimeString);
    const pad = (n: number) => String(n).padStart(2, '0');
    const startTime = `${dateObj.getFullYear()}-${pad(dateObj.getMonth() + 1)}-${pad(dateObj.getDate())}T${pad(dateObj.getHours())}:${pad(dateObj.getMinutes())}:${pad(dateObj.getSeconds())}`;

    console.log("Start Time:", startTime);

    // Call the API to create a booking
    const booking: BookingRequest = {
      driverId: 1, // TODO: Get the userId from AuthContext
      slotId: 1, // Replace with actual slot ID
      startTime: startTime, // Replace with actual start time
    };
    createBooking(axiosInstance, booking)
      .then((response) => {
        const { bookingId, slot } = response;

        navigate("/payment", {
          state: {
            stationName: slot.station.name,
            startTime: startTime,
            chargingPower: `${slot.power}`,
            pricePerKWh: slot.pricePerKWh,
            bookingId: bookingId,
          },
        });
      })
      .catch((error) => {
        console.error("Error creating booking:", error);
      });
  };

  const handleCloseWarningModal = () => setIsWarningModalOpen(false);
  const handleCloseConfirmationModal = () => setIsConfirmationModalOpen(false);


  return (
    <>

    <MainLayout>
      <div className="flex gap-20 mt-12 ml-32">
        {/* Left Column */}
        <div>
          <EVStationDetails
            stationName={stationName}
            chargingSpeeds={systemChargingSpeeds}
            selectedChargingSpeed={selectedChargingSpeed}
            setSelectedChargingSpeed={setSelectedChargingSpeed}
            address={address}
          />
          <div className="mt-12">
            <ScrollableOptionGrid
              gridTitle="Select a Date"
              numberOfLinesToDisplay={3}
              buttons={dateButtons}
              selectedIndex={selectedDateIndex}
              setSelectedIndex={setSelectedDateIndex}
            />
          </div>
        </div>

        {/* Right Column */}
        <div>
          {slotButtons.length === 0 ? (
  <div className="text-red-600 mt-4">No available time slots for this speed.</div>
) : (
  <ScrollableOptionGrid
    gridTitle="Available Time Slots"
    numberOfLinesToDisplay={4}
    buttons={slotButtons}
    selectedIndex={selectedSlotIndex}
    setSelectedIndex={setSelectedSlotIndex}
  />
)}
        </div>
      </div>

      <div className="flex justify-center mt-12">
        <SimpleButton text="Confirm Booking" onClick={handleConfirmBooking} />
      </div>
    </MainLayout>

    {/* Render warning modal */}
    {isWarningModalOpen && (
      <WarningModal
        isOpen={isWarningModalOpen}
        message="Please select a date and time slot before confirming your booking."
        onClose={handleCloseWarningModal}
      />
    )}

    {/* Render confirmation modal */}
    {isConfirmationModalOpen && selectedDateIndex !== null && selectedSlotIndex !== null && (
    <ConfirmationModal
        isOpen={isConfirmationModalOpen}
        message={`Confirm booking for ${dateButtons[selectedDateIndex].firstLine} ${dateButtons[selectedDateIndex].secondLine} at ${slotButtons[selectedSlotIndex].firstLine}?`}
        onConfirm={handleFinalConfirmation}
        onCancel={handleCloseConfirmationModal}
    />
    )}

    </>
  );
}
