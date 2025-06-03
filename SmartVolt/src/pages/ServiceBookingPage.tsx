import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  MainLayout,
  EVStationDetails,
  ScrollableOptionGrid,
  SimpleButton,
  ConfirmationModal,
  WarningModal,
} from "../components";
import { useAuth } from "../contexts/AuthContext";
import { createBooking, getChargingSlotsByStationId } from "../api";
import type { BookingRequest, AvailableSlot } from "../api";

const NUMBER_NEXT_DATES = 14;

const speedPriority: Record<string, number> = {
  Slow: 1,
  Medium: 2,
  Fast: 3,
};

const generateDateButtons = () => {
  const result = [];
  const today = new Date();

  for (let i = 0; i < NUMBER_NEXT_DATES; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    const firstLine = date.toLocaleDateString("en-US", { weekday: "long" });
    const secondLine = date.toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
    });
    result.push({ firstLine, secondLine });
  }

  return result;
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
  const selectedCategoriesTitles =
    location.state?.selectedCategoriesTitles ?? [];
  const chargingSpeedsSelected = location.state?.chargingSpeedsSelected ?? [];
  const speedsIntersection: string[] = chargingSpeedsSelected.filter(
    (speed: string) => selectedCategoriesTitles.includes(speed)
  );
  const fastestSpeed =
    [...speedsIntersection].sort(
      (a, b) => speedPriority[b] - speedPriority[a]
    )[0] ?? "Slow";
  const [selectedChargingSpeed, setSelectedChargingSpeed] =
    useState(fastestSpeed);

  const stationID = location.state?.stationID;

  const stationName = location.state?.stationName;

  const address = location.state?.address;

  const [selectedDateIndex, setSelectedDateIndex] = useState<number>(0);
  const [selectedSlotIndex, setSelectedSlotIndex] = useState<number | null>(
    null
  );

  const [isWarningModalOpen, setIsWarningModalOpen] = useState(false);
  const [isConfirmationModalOpen, setIsConfirmationModalOpen] = useState(false);

  const systemChargingSpeeds = [
    { label: SLOW_LABEL, power: SLOW_CHARGING_POWER },
    { label: MEDIUM_LABEL, power: MEDIUM_CHARGING_POWER },
    { label: FAST_LABEL, power: FAST_CHARGING_POWER },
  ];

  // Fetch available slots from the API
  const [slotButtons, setSlotButtons] = useState<
    { firstLine: string; secondLine: boolean; slotId?: number }[]
  >([]);
  const [, setAvailableSlotData] = useState<AvailableSlot[]>([]);

  useEffect(() => {
    const fetchSlots = async () => {
      if (!stationID || !selectedChargingSpeed) return;

      const today = new Date();
      const selectedDate = new Date(today);

      selectedDate.setDate(today.getDate() + selectedDateIndex);
      const formattedDate = selectedDate.toISOString().split("T")[0];

      try {
        const response = await getChargingSlotsByStationId(
          axiosInstance,
          stationID,
          selectedChargingSpeed,
          formattedDate
        );

        setAvailableSlotData(response.availableSlotMapping);

        // Build 48 slots from 00:00 to 23:30
        const fullDaySlots = Array.from({ length: 48 }, (_, i) => {
          const hour = Math.floor(i / 2)
            .toString()
            .padStart(2, "0");
          const minute = i % 2 === 0 ? "00" : "30";
          return `${hour}:${minute}`;
        });

        console.log("Full day slots:", fullDaySlots);
        const availableTimesMap = new Map<string, number>(); // time -> slotId
        response.availableSlotMapping.forEach((slot) => {
          const time = new Date(slot.startTime).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          });
          availableTimesMap.set(time, slot.slotId);
        });

        console.log("Available times map:", availableTimesMap);

        // Get the current local time for comparison
        const now = new Date(); // Moved up for use in the map function

        const buttons = fullDaySlots.map((time) => {
          const [hourStr, minuteStr] = time.split(":");
          const slotHour = parseInt(hourStr, 10);
          const slotMinute = parseInt(minuteStr, 10);

          // Create a Date object for the current slot's exact time on the selected date
          const slotDateTime = new Date(
            selectedDate.getFullYear(),
            selectedDate.getMonth(),
            selectedDate.getDate(),
            slotHour,
            slotMinute,
            0,
            0
          );

          // Determine if the slot is in the past
          const isPastSlot = slotDateTime.getTime() < now.getTime();

          // A slot is available if it's NOT in the past AND it's marked as available by the API
          const isTrulyAvailable = !isPastSlot && availableTimesMap.has(time);

          return {
            firstLine: time,
            secondLine: isTrulyAvailable, // true/false availability
            slotId: availableTimesMap.get(time), // optional slotId
          };
        });

        console.log("Available slots!! :", buttons);
        setSlotButtons(buttons);
      } catch (err) {
        console.error("Failed to load available slots:", err);
        setSlotButtons([]);
        setAvailableSlotData([]);
      }
    };

    fetchSlots();
  }, [selectedDateIndex, selectedChargingSpeed]);

  const dateButtons = generateDateButtons();

  const handleConfirmBooking = () => {
    if (selectedDateIndex === null || selectedSlotIndex === null) {
      setIsWarningModalOpen(true);
      return;
    }
    setIsConfirmationModalOpen(true);
  };

  const handleFinalConfirmation = () => {
    setIsConfirmationModalOpen(false);
    const selectedSlotLabel = slotButtons[selectedSlotIndex!].firstLine; // e.g., "11:00 AM"

    // Convert to correct format for the API
    const baseDate = new Date();
    baseDate.setDate(baseDate.getDate() + selectedDateIndex);
    const [hours, minutes] = selectedSlotLabel.split(":").map(Number);
    baseDate.setHours(hours, minutes, 0, 0); // zero out seconds and ms
    const pad = (n: number) => String(n).padStart(2, "0");
    const startTime = `${baseDate.getFullYear()}-${pad(
      baseDate.getMonth() + 1
    )}-${pad(baseDate.getDate())}T${pad(baseDate.getHours())}:${pad(
      baseDate.getMinutes()
    )}:00`;

    console.log("Start Time:", startTime);

    // Call the API to create a booking
    const selectedSlot = slotButtons[selectedSlotIndex!];
    if (!selectedSlot.slotId) {
      console.error("Slot ID not found for selected time");
      return;
    }

    // get the driver ID from axiosInstance
    const booking: BookingRequest = {
      slotId: selectedSlot.slotId,
      startTime: startTime,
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
                setSelectedIndex={(index) => {
                  if (index !== null) {
                    setSelectedDateIndex(index);
                  }
                }}
              />
            </div>
          </div>

          {/* Right Column */}
          <div>
            {slotButtons.some((button) => button.secondLine) ? (
              // This block will execute ONLY if there is at least one available slot (secondLine is true)
              <ScrollableOptionGrid
                gridTitle="Available Time Slots"
                numberOfLinesToDisplay={4}
                buttons={slotButtons}
                selectedIndex={selectedSlotIndex}
                setSelectedIndex={setSelectedSlotIndex}
              />
            ) : (
              // This block will execute if no slots are available (all secondLine are false)
              <div data-testid="no-slots-message" className="text-red-600 mt-4">
                No available time slots for this speed.
              </div>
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
          message="Please select both a date and a time slot."
          onClose={handleCloseWarningModal}
        />
      )}

      {/* Render confirmation modal */}
      {isConfirmationModalOpen &&
        selectedDateIndex !== null &&
        selectedSlotIndex !== null && (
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
