import { useEffect, useState, type ReactNode } from "react";
import {
  MainLayout,
  SearchBar,
  EVCard,
  AddStationModal,
  DeactivationModal,
  AddChargingSlotModal,
  CustomAreaChart,
} from "../components";
import { FaCirclePlus } from "react-icons/fa6";

type Station = {
  id: number;
  title: string;
  address: string;
  labels: { text: string; color: string }[];
  actions: ReactNode[];
};

export default function OperatorPage() {
  const [stations, setStations] = useState<Station[]>([]);
  const [usageData, setUsageData] = useState<any[]>([]);
  const [energyData, setEnergyData] = useState<any[]>([]);
  const [totalSessions, setTotalSessions] = useState(0);
  const [totalEnergy, setTotalEnergy] = useState(0);
  const [averageSessions, setAverageSessions] = useState(0);
  const [averageEnergy, setAverageEnergy] = useState(0);
  const [filteredStations, setFilteredStations] = useState<Station[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDeactivationModalOpen, setDeactivationModalOpen] = useState(false);
  const [isAddStationModalOpen, setAddStationModalOpen] = useState(false);
  const [isAddChargingSlotModalOpen, setAddChargingSlotModalOpen] =
    useState(false);

  // Simulate API call to fetch stations
  useEffect(() => {
    const fetchStations = async () => {
      // Simulated delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Example data
      const mockData = Array.from({ length: 10 }, (_, index) => ({
        id: index,
        title: `EV Station ${index + 1}`,
        address: `Address ${index + 1}, Springfield, IL`,
        labels: [
          { text: "Active", color: "bg-green-200 text-green-800" },
          { text: "2 Slots", color: "bg-blue-200 text-blue-800" },
        ],
        actions: [
          <button
            key="add_slot"
            onClick={() => setAddChargingSlotModalOpen(true)}
            className="bg-blue-primary hover:bg-blue-primary-hover cursor-pointer text-white px-4 py-1.5 rounded-md text-lg flex items-center justify-center"
          >
            <FaCirclePlus className="mr-2" />
            <span>Add Slot</span>
          </button>,
          <button
            key="deactivate"
            onClick={() => setDeactivationModalOpen(true)}
            className="bg-blue-primary hover:bg-blue-primary-hover cursor-pointer text-white px-4 py-1.5 rounded-md text-lg"
          >
            Deactivate
          </button>,
        ],
      }));

      setStations(mockData);
      setFilteredStations(mockData);
    };

    fetchStations();
  }, []);

  // Simulate API call to fetch usage and energy data
  useEffect(() => {
    const fetchUsageData = async () => {
      // Simulated delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Example data
      const mockUsageData = Array.from({ length: 12 }, (_, index) => ({
        name: `Month ${index + 1}`,
        value: Math.floor(Math.random() * 1000),
      }));

      setUsageData(mockUsageData);
      setTotalSessions(
        mockUsageData.reduce((acc, data) => acc + data.value, 0)
      );
      setAverageSessions(
        parseFloat(
          (
            mockUsageData.reduce((acc, data) => acc + data.value, 0) /
            mockUsageData.length
          ).toFixed(1)
        )
      );
    };
    const fetchEnergyData = async () => {
      // Simulated delay
      await new Promise((resolve) => setTimeout(resolve, 1000));
      // Example data
      const mockEnergyData = Array.from({ length: 12 }, (_, index) => ({
        name: `Month ${index + 1}`,
        value: Math.floor(Math.random() * 5000),
      }));
      setEnergyData(mockEnergyData);
      setTotalEnergy(mockEnergyData.reduce((acc, data) => acc + data.value, 0));
      setAverageEnergy(
        parseFloat(
          (
            mockEnergyData.reduce((acc, data) => acc + data.value, 0) /
            mockEnergyData.length
          ).toFixed(2)
        )
      );
    };
    fetchUsageData();
    fetchEnergyData();
  }, []);

  // Filter when search term changes
  useEffect(() => {
    const results = stations.filter((station) =>
      station.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredStations(results);
  }, [searchTerm, stations]);

  // Handle deactivation
  const handleDeactivation = (reason: string) => {
    // Logic to deactivate the charging station with the provided reason
    console.log("Deactivating station with reason:", reason);
    setDeactivationModalOpen(false);
  };

  // Handle adding a new station
  const handleAddStation = (stationData: { name: string; address: string }) => {
    // Logic to add a new charging station using the received data
    console.log("New charging station added:", stationData);
    setAddStationModalOpen(false);
  };

  // Handle adding a new charging slot
  const handleAddChargingSlot = (slotData: {
    price: number;
    speed: string;
  }) => {
    // Logic to add a new charging slot using the received data
    console.log("New charging slot added:", slotData);
    setAddChargingSlotModalOpen(false);
  };

  return (
    <MainLayout>
      <div className="flex h-screen">
        <div className="flex-1 p-10 flex flex-col">
          {/* Left side content */}
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Charging Stations</h1>
              <label className="text-xl mb-10 block">
                Manage the status of EV charging stations
              </label>
            </div>
            <button
              onClick={() => setAddStationModalOpen(true)}
              className="bg-blue-primary hover:bg-blue-primary-hover cursor-pointer text-white px-4 py-2 rounded-md text-lg"
            >
              Add Station
            </button>
          </div>
          <hr className="border-gray-200 mb-10 border-2" />
          <SearchBar
            placeholder="Search for Charging Station"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <div className="mt-5 flex-1 overflow-y-scroll space-y-4 pr-6">
            {filteredStations.map((station, index) => (
              <EVCard
                key={index}
                title={station.title}
                address={station.address}
                labels={station.labels}
                actions={station.actions}
              />
            ))}
          </div>
        </div>
        <div className="flex-1 p-10 flex flex-col">
          {/* Right side content */}
          <h1 className="text-4xl font-bold mb-2">Statistics</h1>
          <label className="text-xl mb-10 block">
            Monitor usage across EV charging stations
          </label>
          <hr className="border-gray-200 mb-10 border-2" />
          <div className="flex-1 flex flex-col">
            <div className="h-1/5 flex">
              <div className="flex-1 mr-5 rounded-2xl border-2 border-gray-200 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold">{totalSessions}</span>
                <span className="text-gray-500 text-xl">Total Sessions</span>
              </div>
              <div className="flex-1 ml-5 rounded-2xl border-2 border-gray-200 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold">{totalEnergy} kWh</span>
                <span className="text-gray-500 text-xl">
                  Total Energy Delivered
                </span>
              </div>
            </div>
            <div className="flex-1 p-6 flex rounded-2xl mt-10 border-2 border-gray-200">
              <div className="flex-1 mr-2 flex flex-col">
                <h2 className="text-2xl font-bold mb-4">Usage Overview</h2>
                <div className="flex-1 rounded-md mb-4">
                  <CustomAreaChart data={usageData} dataKey="value" />
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Average Sessions/Month</span>
                  <span className="font-bold">{averageSessions}</span>
                </div>
                <div className="flex justify-between text-lg mt-2">
                  <span className="text-gray-600">Average Stations</span>
                  <span className="font-bold">15</span>
                </div>
              </div>
              <div className="flex-1 ml-2 flex flex-col">
                <h2 className="text-2xl font-bold mb-4">Energy Delivered</h2>
                <div className="flex-1 rounded-md mb-4">
                  <CustomAreaChart data={energyData} dataKey="value" />
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Average Energy/Month</span>
                  <span className="font-bold">{averageEnergy} kWh</span>
                </div>
                <div className="flex justify-between text-lg mt-2">
                  <span className="text-gray-600">Uptime</span>
                  <span className="font-bold">98,7%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <DeactivationModal
        isOpen={isDeactivationModalOpen}
        onClose={() => setDeactivationModalOpen(false)}
        onConfirm={handleDeactivation}
      />
      <AddStationModal
        isOpen={isAddStationModalOpen}
        onClose={() => setAddStationModalOpen(false)}
        onConfirm={handleAddStation}
      />
      <AddChargingSlotModal
        isOpen={isAddChargingSlotModalOpen}
        onClose={() => setAddChargingSlotModalOpen(false)}
        onConfirm={handleAddChargingSlot}
      />
    </MainLayout>
  );
}
