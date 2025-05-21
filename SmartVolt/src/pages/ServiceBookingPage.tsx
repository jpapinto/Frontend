import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MainLayout, EVStationDetails, ScrollableOptionGrid, SimpleButton, ConfirmationModal, WarningModal  } from "../components";

export default function ServiceBookingPage() {
  const navigate = useNavigate();

  const [selectedDateIndex, setSelectedDateIndex] = useState<number | null>(null);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number | null>(null);
  const [selectedChargingSpeed, setSelectedChargingSpeed] = useState("Slow");

  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

  const stationName = "Central Plaza Charging Station";
  const address = "123 Main St, Springfield, IL";
  
  const chargingSpeeds = [
    { label: "Slow", power: "15 kW" },
    { label: "Medium", power: "30 kW" },
    { label: "Fast", power: "50 kW" },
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

  const slotButtons = slotButtonsPerSpeed[selectedChargingSpeed] || [];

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
    const selectedDate = dateButtons[selectedDateIndex!];
    const selectedSlot = slotButtons[selectedSlotIndex!];

    console.log(`Booking confirmed for ${selectedDate.firstLine} ${selectedDate.secondLine} at ${selectedSlot.firstLine}`);
    setIsConfirmationModalOpen(false);
    navigate("/payment");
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
            chargingSpeeds={chargingSpeeds}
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
          <ScrollableOptionGrid
            gridTitle="Available Time Slots"
            numberOfLinesToDisplay={4}
            buttons={slotButtons}
            selectedIndex={selectedSlotIndex}
            setSelectedIndex={setSelectedSlotIndex}
          />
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
