import { MainLayout, SeverityLabel, SimpleTable } from "../components";
import type { CollumnDefinition } from "../components/Tables/SimpleTable";

import { BsEvStation } from "react-icons/bs";
import { IoMdSpeedometer } from "react-icons/io";
import { MdPower } from "react-icons/md";
import { SlEnergy } from "react-icons/sl";
import { BsCalendarDateFill } from "react-icons/bs";
import { LuFileSearch } from "react-icons/lu";
import { GiMoneyStack } from "react-icons/gi";
import { FiUser } from "react-icons/fi";

export default function ServiceChargingHistoryPage() {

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
    { name: "Charging Power (kW)", sortable: false, initialSortDirection: "desc", icon: <MdPower /> },
    { name: "Energy Delivered (kWh)", sortable: false, icon: <SlEnergy /> },
    { name: "Price per kWh", sortable: false, icon: <LuFileSearch /> },
    { name: "Cost", sortable: false, icon: <GiMoneyStack /> },
  ];

  const rows = [
    ["Apr 12 2025, 10:30 ", "Elm Street EV Hub", <SeverityLabel key="row-1-label" text="Fast" textColor={getTextColor("Fast")} bgColor={getBgColor("Fast")}/>, "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 11:00 ", "Elm Street EV Hub", <SeverityLabel key="row-2-label" text="Slow" textColor={getTextColor("Slow")} bgColor={getBgColor("Slow")}/>, "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 11:30 ", "Elm Street EV Hub", <SeverityLabel key="row-3-label" text="Fast" textColor={getTextColor("Fast")} bgColor={getBgColor("Fast")}/>, "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 12:00 ", "Elm Street EV Hub", <SeverityLabel key="row-4-label" text="Medium" textColor={getTextColor("Medium")} bgColor={getBgColor("Medium")}/>, "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 12:30 ", "Elm Street EV Hub", <SeverityLabel key="row-5-label" text="Slow" textColor={getTextColor("Slow")} bgColor={getBgColor("Slow")}/>, "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 13:00 ", "Elm Street EV Hub", <SeverityLabel key="row-6-label" text="Medium" textColor={getTextColor("Medium")} bgColor={getBgColor("Medium")}/>, "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 13:30 ", "Elm Street EV Hub", <SeverityLabel key="row-7-label" text="Slow" textColor={getTextColor("Slow")} bgColor={getBgColor("Slow")}/>, "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 14:00 ", "Elm Street EV Hub", <SeverityLabel key="row-8-label" text="Fast" textColor={getTextColor("Fast")} bgColor={getBgColor("Fast")}/>, "22 kW", "11 kWh", "0.25€", "2.75€"],
  ];

  const handleSort = (index: number, direction: "asc" | "desc") => {
    console.log(`Sort by column ${index} with direction ${direction}`);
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
          <SimpleTable columns={columns} rows={rows} onSort={handleSort} />
        </div>
      </div>
    </MainLayout>

  );
}
