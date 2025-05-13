// import { BrowserRouter } from "react-router-dom";
// import AppRoutes from "./routers/router";

// export default function App() {
//   return (
//     <BrowserRouter>
//       <AppRoutes />
//     </BrowserRouter>
//   );
// }

import type { CollumnDefinition } from "./components/Tables/SimpleTable";
import { SimpleTable } from "./components";
import { BiSolidCategory } from "react-icons/bi";
import { PiWarningDiamondFill, PiArrowsCounterClockwiseBold } from "react-icons/pi";
import { TbStatusChange } from "react-icons/tb";
import { BsCalendarDateFill } from "react-icons/bs";
import { LuFileSearch } from "react-icons/lu";
import { RiMoneyDollarCircleLine } from "react-icons/ri";

const App: React.FC = () => {

  const widthClass = "w-3/4";
  const heightClass = "h-full";
  
  const columns: CollumnDefinition[] = [
    { name: "Date", sortable: false, icon: <BiSolidCategory /> },
    { name: "Station", sortable: false, icon: <PiWarningDiamondFill /> },
    { name: "Charging Speed", sortable: false, icon: <TbStatusChange /> },
    { name: "Charging Power (kW)", sortable: true, initialSortDirection: "desc", icon: <BsCalendarDateFill /> },
    { name: "Energy Delivered (kWh)", sortable: false, icon: <PiArrowsCounterClockwiseBold /> },
    { name: "Price per kWh", sortable: false, icon: <LuFileSearch /> },
    { name: "Cost", sortable: false, icon: <RiMoneyDollarCircleLine /> },
  ];

  const rows = [
    ["Apr 12 2025, 10:30 ", "Elm Street EV Hub", "Medium", "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 11:00 ", "Elm Street EV Hub", "Medium", "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 11:30 ", "Elm Street EV Hub", "Medium", "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 12:00 ", "Elm Street EV Hub", "Medium", "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 12:30 ", "Elm Street EV Hub", "Medium", "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 13:00 ", "Elm Street EV Hub", "Medium", "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 13:30 ", "Elm Street EV Hub", "Medium", "22 kW", "11 kWh", "0.25€", "2.75€"],
    ["Apr 12 2025, 14:00 ", "Elm Street EV Hub", "Medium", "22 kW", "11 kWh", "0.25€", "2.75€"],
  ];

  const handleSort = (index: number, direction: "asc" | "desc") => {
    console.log(`Sort by column ${index} with direction ${direction}`);
  }

  return (
    <div className="p-4">
        <div className=" justify-center items-center p-4">
          <div className={`overflow-x-auto ${widthClass} ${heightClass}`}>
            <SimpleTable columns={columns} rows={rows} onSort={handleSort} />
          </div>
        </div>
      </div> 
  );
};

export default App;