import { useEffect, useState, type ReactNode } from "react";
import { MainLayout, SearchBar, EVCard, ActionModal } from "../components";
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

  // Handle confirmation action
  const handleDeactivation = () => {
    // Logic to deactvate the charging station
    console.log("Charging station deactivated");
    setDeactivationModalOpen(false);
  };

  const handleAddStation = () => {
    // Logic to add a new charging station
    console.log("New charging station added");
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
    <>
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
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart
                        data={data1}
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
                        <YAxis width={45}/>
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
                    <span className="text-gray-600">
                      Average Sessions/Month
                    </span>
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
                        <YAxis width={45}/>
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
        <ActionModal
          isOpen={isDeactivationModalOpen}
          title="Deactivate Charging Station"
          message="Provide a reason for deactivating this charging station."
          onCancel={() => setDeactivationModalOpen(false)}
          actions={
            <>
              <button
                onClick={() => setDeactivationModalOpen(false)}
                className="cursor-pointer px-4 py-2 bg-gray-200 text-gray-800 text-lg rounded-md hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleDeactivation}
                className="cursor-pointer px-4 py-2 bg-blue-primary text-white text-lg rounded-md hover:bg-blue-primary-hover"
              >
                Confirm
              </button>
            </>
          }
          inputs={[
            <label key="reason" className="block">
              <span className="block text-sm font-medium text-gray-500 mb-2">
                Reason for deactivation
              </span>
              <select className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200">
                <option value="">Select a reason</option>
                <option value="maintenance">Maintenance</option>
                <option value="malfunction">Malfunction</option>
                <option value="other">Other</option>
              </select>
            </label>,
          ]}
        />
        <ActionModal
          isOpen={isAddStationModalOpen}
          title="Station Management"
          message="Register new station."
          onCancel={() => setAddStationModalOpen(false)}
          actions={
            <>
              <button
                onClick={() => setAddStationModalOpen(false)}
                className="cursor-pointer px-4 py-2 bg-gray-200 text-gray-800 text-lg rounded-md hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleAddStation}
                className="cursor-pointer px-4 py-2 bg-blue-primary text-white text-lg rounded-md hover:bg-blue-primary-hover"
              >
                Confirm
              </button>
            </>
          }
          inputs={[
            <label key="name" className="block">
              <span className="block text-sm font-medium text-gray-500 mb-2">
                Name
              </span>
              <input className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200" />
            </label>,
            <label key="address" className="block">
              <span className="block text-sm font-medium text-gray-500 mb-2">
                Address
              </span>
              <input className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200" />
            </label>,
            <label key="speed" className="block">
              <span className="block text-sm font-medium text-gray-500 mb-2">
                Charging Speed
              </span>
              <select className="w-full rounded-md border border-gray-300 bg-white px-4 py-3 text-md text-gray-500 transition duration-150 focus:border-gray-500 focus:outline-none focus:ring-2 focus:ring-gray-200">
                <option value="maintenance">Slow</option>
                <option value="malfunction">Medium</option>
                <option value="other">Fast</option>
              </select>
            </label>,
          ]}
        />
      </MainLayout>
    </>
  );
}
