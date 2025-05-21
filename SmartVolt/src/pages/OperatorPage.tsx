import { useEffect, useState, type ReactNode } from "react";
import {
  MainLayout,
  SearchBar,
  EVCard,
  AddStationModal,
  DeactivationModal,
  CustomAreaChart,
} from "../components";
import {
  ResponsiveContainer,
  Area,
  AreaChart,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Station = {
  id: number;
  title: string;
  address: string;
  labels: { text: string; color: string }[];
  actions: ReactNode[];
};

export default function OperatorPage() {
  const [stations, setStations] = useState<Station[]>([]);
  const [filteredStations, setFilteredStations] = useState<Station[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDeactivationModalOpen, setDeactivationModalOpen] = useState(false);
  const [isAddStationModalOpen, setAddStationModalOpen] = useState(false);

  // Simulate API call
  useEffect(() => {
    const fetchStations = async () => {
      // Simulated delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      // Example data
      const mockData = Array.from({ length: 10 }, (_, index) => ({
        id: index,
        title: `EV Station ${index + 1}`,
        address: `Address ${index + 1}, Springfield, IL`,
        labels: [{ text: "Active", color: "bg-green-200 text-green-800" }],
        actions: [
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
  const handleAddStation = (stationData: {
    name: string;
    address: string;
    speed: string;
  }) => {
    // Logic to add a new charging station using the received data
    console.log("New charging station added:", stationData);
    setAddStationModalOpen(false);
  };

  const data1 = [
    { name: "Jan", value: 4000 },
    { name: "Feb", value: 3000 },
    { name: "Mar", value: 2000 },
    { name: "Apr", value: 2780 },
    { name: "May", value: 1890 },
    { name: "Jun", value: 2390 },
    { name: "Jul", value: 3490 },
    { name: "Aug", value: 4000 },
    { name: "Sep", value: 3000 },
    { name: "Oct", value: 2000 },
    { name: "Nov", value: 2780 },
    { name: "Dec", value: 1890 },
  ];

  const data2 = [
    { name: "Jan", value: 900 },
    { name: "Feb", value: 1200 },
    { name: "Mar", value: 800 },
    { name: "Apr", value: 1500 },
    { name: "May", value: 2000 },
    { name: "Jun", value: 1300 },
    { name: "Jul", value: 3000 },
    { name: "Aug", value: 2300 },
    { name: "Sep", value: 4000 },
    { name: "Oct", value: 1800 },
    { name: "Nov", value: 5000 },
    { name: "Dec", value: 2500 },
  ];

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
                <span className="text-4xl font-bold">235</span>
                <span className="text-gray-500 text-xl">Total Sessions</span>
              </div>
              <div className="flex-1 ml-5 rounded-2xl border-2 border-gray-200 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold">53,600 kWh</span>
                <span className="text-gray-500 text-xl">
                  Total Energy Delivered
                </span>
              </div>
            </div>
            <div className="flex-1 p-6 flex rounded-2xl mt-10 border-2 border-gray-200">
              <div className="flex-1 mr-2 flex flex-col">
                <h2 className="text-2xl font-bold mb-4">Usage Overview</h2>
                <div className="flex-1 rounded-md mb-4">
                  <CustomAreaChart
                    data={data1}
                    dataKey="value"
                  />
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Average Sessions/Month</span>
                  <span className="font-bold">20.2</span>
                </div>
                <div className="flex justify-between text-lg mt-2">
                  <span className="text-gray-600">Average Stations</span>
                  <span className="font-bold">15</span>
                </div>
              </div>
              <div className="flex-1 ml-2 flex flex-col">
                <h2 className="text-2xl font-bold mb-4">Energy Delivered</h2>
                <div className="flex-1 rounded-md mb-4">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart
                      data={data2}
                      margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
                    >
                      <defs>
                        <linearGradient
                          id="colorUv"
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="1"
                        >
                          <stop
                            offset="5%"
                            stopColor="#8884d8"
                            stopOpacity={0.8}
                          />
                          <stop
                            offset="95%"
                            stopColor="#8884d8"
                            stopOpacity={0}
                          />
                        </linearGradient>
                      </defs>
                      <XAxis dataKey="name" />
                      <YAxis width={45} />
                      <CartesianGrid strokeDasharray="3 3" />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#3e65aa"
                        fillOpacity={1}
                        fill="url(#colorUv)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex justify-between text-lg">
                  <span className="text-gray-600">Average Energy/Month</span>
                  <span className="font-bold">228 kWh</span>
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
    </MainLayout>
  );
}
