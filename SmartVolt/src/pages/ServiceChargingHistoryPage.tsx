import { MainLayout, SeverityLabel, SimpleTable } from "../components";
import type { CollumnDefinition } from "../components/Tables/SimpleTable";

import { useAuth } from "../contexts/AuthContext";
import { getUserBookings } from "../api";
import type { ChargingHistoryResponse } from "../api"


import { BsEvStation } from "react-icons/bs";
import { IoMdSpeedometer } from "react-icons/io";
import { MdPower } from "react-icons/md";
import { SlEnergy } from "react-icons/sl";
import { BsCalendarDateFill } from "react-icons/bs";
import { LuFileSearch } from "react-icons/lu";
import { GiMoneyStack } from "react-icons/gi";
import { FiUser } from "react-icons/fi";

import { useEffect, useState } from "react";

export default function ServiceChargingHistoryPage() {
  const { axiosInstance } = useAuth();// Destructure user from useAuth
  const [chargingHistory, setChargingHistory] = useState<ChargingHistoryResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  function getTextColor(level: "Fast" | "Medium" | "Slow") {
    switch (level) {
      case "Fast":
        return "#dbeafe";  // Light on Dark Blue
      case "Medium":
        return "#1e3a8a";  // Dark on Mid Blue
      case "Slow":
        return "#1e3a8a";  // Dark on Light Blue
      default:
        return "#000000";  // Fallback
    }
  }

  function getBgColor(level: "Fast" | "Medium" | "Slow") {
    switch (level) {
      case "Fast":
        return "#1e3a8a";  // Light on Dark Blue
      case "Medium":
        return "#93c5fd";  // Dark on Mid Blue
      case "Slow":
        return "#dbeafe";  // Dark on Light Blue
      default:
        return "#ffffff";  // Fallback
    }
  }

  const columns: CollumnDefinition[] = [
    { name: "Date", sortable: false, icon: <BsCalendarDateFill /> },
    { name: "Station", sortable: false, icon: <BsEvStation /> },
    { name: "Charging Speed", sortable: false, icon: <IoMdSpeedometer /> },
    { name: "Charging Power (kW)", sortable: false, icon: <MdPower /> },
    { name: "Energy Delivered (kWh)", sortable: false, icon: <SlEnergy /> },
    { name: "Price per kWh", sortable: false, icon: <LuFileSearch /> },
    { name: "Cost", sortable: false, icon: <GiMoneyStack /> },
  ];

  // Fetch user bookings from the API
  useEffect(() => {
    const fetchBookings = async () => {
      // No need to check for userId here, as it's handled on the backend
      try {
        setLoading(true);
        // Call getUserBookings without the userId parameter
        const data = await getUserBookings(axiosInstance);
        setChargingHistory(data);
      } catch (err) {
        console.error("Failed to fetch charging history:", err);
        setError("Failed to load charging history. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [axiosInstance]);


  // Transform API data into table rows
  const rows = chargingHistory.map((booking, index) => {
    const bookingDate = new Date(booking.startTime);
    const formattedDate = bookingDate.toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });
    const formattedTime = bookingDate.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      hour12: false, // Use 24-hour format
    });

    return [
      `${formattedDate}, ${formattedTime}`, // Format date and time
      booking.chargingStationName,
      <SeverityLabel
        key={`row-${index}-label`}
        text={booking.chargingSpeed}
        textColor={getTextColor(booking.chargingSpeed as "Fast" | "Medium" | "Slow")}
        bgColor={getBgColor(booking.chargingSpeed as "Fast" | "Medium" | "Slow")}
      />,
      `${booking.power} kW`,
      `${booking.energyDelivered} kWh`,
      `${booking.pricePerKWh.toFixed(2)}€`, // Format currency
      `${booking.cost.toFixed(2)}€`, // Format currency
    ];
  });

  if (loading) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-full">
          <p data-testid="loading-message">Loading charging history...</p>
        </div>
      </MainLayout>
    );
  }
  
  if (error) {
    return (
      <MainLayout>
        <div className="flex justify-center items-center h-full">
          <p data-testid="error-message" className="text-red-500">{error}</p>
        </div>
      </MainLayout>
    );
  }


  return (
    <MainLayout>
      {/* Page Title */}
      <div className="flex flex-col items-center mt-8 mb-4">
        <div className="flex items-center gap-2">
          <FiUser className="w-8 h-8" />
          <h1 className="text-2xl font-bold">Charging History</h1>
        </div>
        <hr className="w-1/2 border-t-4 border-gray-300 mt-2 rounded-full" />
      </div>

      {/* Centered Table */}
      <div className="flex justify-center items-center p-6">
        <div className="overflow-x-auto w-full max-w-6xl">
          {rows.length > 0 ? (
            <SimpleTable columns={columns} rows={rows}/>
          ) : (
            <p data-testid="no-history-message" className="text-center text-gray-600">No charging history found.</p>
          )}
        </div>
      </div>
    </MainLayout>

  );
}
