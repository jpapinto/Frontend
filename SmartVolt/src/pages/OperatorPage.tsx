import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  MainLayout,
  SearchBar,
  EVCard,
  AddStationModal,
  DeactivationModal,
  ActivationModal,
  AddChargingSlotModal,
  CustomAreaChart,
} from "../components";
import { FaCirclePlus } from "react-icons/fa6";
import { useAuth } from "../contexts/AuthContext";
import {
  postChargingStation,
  getChargingStations,
  updateChargingStationStatus,
  addChargingStationSlot,
  getSessions,
} from "../api";
import type { ChargingStation, ChargingStationRequest, ChargingStationSlotRequest, OperatorSessionsResponse } from "../api";

type Station = {
  id: number;
  title: string;
  address: string;
  labels: { text: string; color: string }[];
  actions: ReactNode[];
};

export default function OperatorPage() {
  const { axiosInstance } = useAuth();
  const [stations, setStations] = useState<Station[]>([]);
  const [filteredStations, setFilteredStations] = useState<Station[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [sessionsStats, setSessionsStats] = useState<OperatorSessionsResponse | null>(null);
  const [sessionsPerMonth, setSessionsPerMonth] = useState<any[]>([]);
  const [usageData, setUsageData] = useState<any[]>([]);
  const [energyData, setEnergyData] = useState<any[]>([]);
  const [totalSessions, setTotalSessions] = useState(0);
  const [totalEnergy, setTotalEnergy] = useState(0);
  const [averageSessions, setAverageSessions] = useState(0);
  const [averageEnergy, setAverageEnergy] = useState(0);
  const [isDeactivationModalOpen, setDeactivationModalOpen] = useState(false);
  const [isActivationModalOpen, setActivationModalOpen] = useState(false);
  const [isAddStationModalOpen, setAddStationModalOpen] = useState(false);
  const [isAddChargingSlotModalOpen, setAddChargingSlotModalOpen] =
    useState(false);
  const [refreshStationsTrigger, setRefreshStationsTrigger] = useState(0);
  const selectedStationIdRef = useRef<number | null>(null);

  const formatStations = (stations: ChargingStation[]): Station[] => {
    return stations.map((station) => ({
      id: station.stationId,
      title: station.name,
      address: station.address,
      labels: [
        {
          text: station.availability ? "Active" : "Inactive",
          color: station.availability
            ? "bg-green-200 text-green-800"
            : "bg-red-200 text-red-800",
        },
        {
          text: `${station.slots.length} Slots`,
          color: "bg-blue-200 text-blue-800",
        },
      ],
      actions: [
        <button
          data-testid="station-card-add-slot"
          onClick={() => {
            selectedStationIdRef.current = station.stationId;
            setAddChargingSlotModalOpen(true)
          }}
          className="bg-blue-primary hover:bg-blue-primary-hover cursor-pointer text-white px-4 py-1.5 rounded-md text-lg flex items-center justify-center"
        >
          <FaCirclePlus className="mr-2" />
          <span>Add Slot</span>
        </button>,
        station.availability ? (
            <button
            key="deactivate"
            data-testid="station-card-deactivate"
            onClick={() => {
              selectedStationIdRef.current = station.stationId;
              setDeactivationModalOpen(true);
            }}
            className="bg-blue-primary hover:bg-blue-primary-hover cursor-pointer text-white px-4 py-1.5 rounded-md text-lg w-32"
            >
            Deactivate
            </button>
          ) : (
            <button
            key="activate"
            data-testid="station-card-activate"
            onClick={() => {
              selectedStationIdRef.current = station.stationId;
              setActivationModalOpen(true);
            }}
            className="bg-blue-primary hover:bg-blue-primary-hover cursor-pointer text-white px-4 py-1.5 rounded-md text-lg w-32"
            >
            Activate
            </button>
        ),
      ],
    }));
  };

  useEffect(() => {
    const fetchStations = async () => {
      try {
        const apiStations: ChargingStation[] = await getChargingStations(
          axiosInstance
        );
        const formattedStations = formatStations(apiStations);
        setStations(formattedStations);
        setFilteredStations(formattedStations);
      } catch (error) {
        console.error("Error fetching stations:", error);
        return;
      }
    };

    fetchStations();
  }, [refreshStationsTrigger]);

  // Fetch sessions statistics
  useEffect(() => {
    const fetchSessionsStats = async () => {
      try {
        const response: OperatorSessionsResponse = await getSessions(axiosInstance);
        console.log("Fetched sessions statistics:", response);
        setSessionsStats(response);
        const sessionsData = Object.entries(response.monthSessions).map(([month, count]) => ({
          name: month,
          value: count,
        }));
        console.log("Formatted sessions data:", sessionsData);
        setSessionsPerMonth(sessionsData);
      } catch (error) {
        console.error("Error fetching sessions statistics:", error);
        return;
      }
    };
    fetchSessionsStats();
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
  const handleDeactivation = async (reason: string) => {
    try {
      await updateChargingStationStatus(
        axiosInstance,
        selectedStationIdRef.current!,
        false
      );
    } catch (error) {
      console.error("Error deactivating station:", error);
      return;
    }
    console.log(
      "Deactivating station",
      selectedStationIdRef.current,
      "for reason:",
      reason
    );
    setDeactivationModalOpen(false);
    setRefreshStationsTrigger((prev) => prev + 1); // Trigger refresh
  };

  // Handle activation
  const handleActivation = async () => {
    try {
      await updateChargingStationStatus(
        axiosInstance,
        selectedStationIdRef.current!,
        true
      );
    } catch (error) {
      console.error("Error activating station:", error);
      return;
    }
    console.log("Activating station", selectedStationIdRef.current);
    setActivationModalOpen(false);
    setRefreshStationsTrigger((prev) => prev + 1); // Trigger refresh
  };

  // Handle adding a new station
  const handleAddStation = async (stationData: {
    name: string;
    address: string;
    latitude: number;
    longitude: number;
  }) => {
    try {
      const newStation: ChargingStationRequest = {
        name: stationData.name,
        address: stationData.address,
        latitude: stationData.latitude,
        longitude: stationData.longitude
      };
      const result = await postChargingStation(axiosInstance, newStation);
      console.log("New charging station added:", result);
    } catch (error) {
      console.error("Error adding new station:", error);
    }
    setAddStationModalOpen(false);
    setRefreshStationsTrigger((prev) => prev + 1); // Trigger refresh
  };

  // Handle adding a new charging slot
  const handleAddChargingSlot = (slotData: {
    price: number;
    speed: string;
  }) => {
    try {
      const newSlot: ChargingStationSlotRequest = {
        pricePerKWh: slotData.price,
        chargingSpeed: slotData.speed.charAt(0).toUpperCase() + slotData.speed.slice(1),
      };
      addChargingStationSlot(
        axiosInstance,
        selectedStationIdRef.current!,
        newSlot
      );
      console.log("New charging slot added:", newSlot);
    } catch (error) {
      console.error("Error adding new charging slot:", error);
    }
    setAddChargingSlotModalOpen(false);
    setRefreshStationsTrigger((prev) => prev + 1); // Trigger refresh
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
              data-testid="add-station"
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
            {filteredStations.length > 0 ? (
              filteredStations.map((station, index) => (
                <EVCard
                  data-testid={`station-card-index-${index}`}
                  key={index}
                  title={station.title}
                  address={station.address}
                  labels={station.labels}
                  actions={station.actions}
                />
              ))
            ) : (
              <div className="mt-5 text-gray-500 text-2xl" data-testid="no-stations-message">
                No stations found
              </div>
            )}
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
                <span className="text-4xl font-bold">{sessionsStats?.totalSessions}</span>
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
                  <CustomAreaChart data={sessionsPerMonth} dataKey="value" />
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Average Sessions/Month</span>
                  <span className="font-bold">{sessionsStats?.averageSessionsPerMonth}</span>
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
      <ActivationModal
        isOpen={isActivationModalOpen}
        onClose={() => setActivationModalOpen(false)}
        onConfirm={handleActivation}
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
