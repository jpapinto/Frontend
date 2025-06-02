import { useNavigate } from "react-router-dom";
import { CheckboxFilter, MainLayout, MapComponent } from "../components";
import { useEffect, useState } from "react";
import { getChargingStationsByChargingSpeed } from "../api";
import { useAuth } from "../contexts/AuthContext";

type MarkerType = {
  latlng: { latitude: number; longitude: number };
  address: string;
  title: string;
  stationID: string;
  callable: () => void;
};


export default function ServiceStationsMapPage() {
  const SLOW_LABEL = "Slow";
  const MEDIUM_LABEL = "Medium";
  const FAST_LABEL = "Fast";
  const SLOW_CHARGING_POWER = "10 kW";
  const MEDIUM_CHARGING_POWER = "20 kW";
  const LATITUDE_DEFAULT = 40.643605;
  const LONGITUDE_DEFAULT = -8.647361;
  const ZOOM_DEFAULT = 13;

  const { axiosInstance } = useAuth();
  const navigate = useNavigate();
  const [categoriesTitles] = useState<string[]>([SLOW_LABEL, MEDIUM_LABEL, FAST_LABEL]);
  const [descriptions] = useState<Record<string, string>>({
    Slow: `Slow charging stations - below ${SLOW_CHARGING_POWER}`,
    Medium: `Medium charging stations - between ${SLOW_CHARGING_POWER} and ${MEDIUM_CHARGING_POWER}`,
    Fast: `Fast charging stations - above ${MEDIUM_CHARGING_POWER}`,
  });

  const [selectedCategoriesTitles, setSelectedCategoriesTitles] = useState<string[]>(
  localStorage.getItem("selectedCategories")
    ? JSON.parse(localStorage.getItem("selectedCategories") || "[]")
    : [SLOW_LABEL, MEDIUM_LABEL, FAST_LABEL]
  );
  const [filteredMarkers, setFilteredMarkers] = useState<MarkerType[]>([]);

  const handleNavigateToBooking = (
    stationID: string, 
    stationName: string, 
    address: string,
    chargingSpeeds: string[],
    selectedCategoriesTitles: string[]
  ) => { 
    console.log("Navigating to booking with state:", { stationID, stationName, address, chargingSpeedsSelected: chargingSpeeds, selectedCategoriesTitles });
    navigate("/booking", 
      { 
        state: { 
          stationID: stationID,
          stationName: stationName,
          address: address,
          selectedCategoriesTitles,
          chargingSpeedsSelected: chargingSpeeds,
        }
      }
    );};

  useEffect(() => {
  const fetchStations = async () => {
    if (selectedCategoriesTitles.length === 0) {
      // Clear the map if no filters are selected
      setFilteredMarkers([]);
      return;
    }

    try {
      const response = await getChargingStationsByChargingSpeed(
        axiosInstance,
        selectedCategoriesTitles
      );

      console.log("Fetched stations:", response.stations);

      const stationsWithCallable = response.stations.map(station => ({
        latlng: {
          latitude: station.latitude,
          longitude: station.longitude,
        },
        address: station.address,
        title: station.name,
        stationID: station.stationId.toString(),
        callable: () => handleNavigateToBooking(
          station.stationId.toString(), 
          station.name, 
          station.address,
          station.stationSlotChargingSpeeds,
          selectedCategoriesTitles
        ),
      }));

      setFilteredMarkers(stationsWithCallable);
    } catch (error) {
      console.error("Failed to fetch stations:", error);
    }
  };

  fetchStations();
  localStorage.setItem("selectedCategories", JSON.stringify(selectedCategoriesTitles));
}, [selectedCategoriesTitles]);


  const [viewMode, setViewMode] = useState<"markers" | "heatmap">(
    localStorage.getItem("viewMode") === "markers" ? "markers" : "heatmap"
  );

  const startPosition = {
    latitude: parseFloat(localStorage.getItem("latitude") ?? LATITUDE_DEFAULT.toString()),
    longitude: parseFloat(localStorage.getItem("longitude") ?? LONGITUDE_DEFAULT.toString()),
    zoom: parseInt(localStorage.getItem("zoom") ?? ZOOM_DEFAULT.toString(), 10),
  };

  const viewModeButton = (
    <button
      data-testid="toggle-view-mode-button"
      className={`w-full px-4 py-2 text-white rounded transition-colors duration-200 ${
        viewMode === "markers" ? "bg-blue-600 hover:bg-blue-700" : "bg-blue-800 hover:bg-blue-900"
      }`}
      onClick={() => {
        const newViewMode = viewMode === "markers" ? "heatmap" : "markers";
        setViewMode(newViewMode);
        localStorage.setItem("viewMode", newViewMode);
      }}
    >
      {viewMode === "markers" ? "Show Heatmap" : "Show Markers"}
    </button>
  );

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row min-h-screen bg-gray-100 p-2 gap-2">
        <CheckboxFilter
          data-testid="charging-speed-filter-section"
          categories={categoriesTitles}
          descriptions={descriptions}
          selectedCategories={selectedCategoriesTitles} // pass selected categories
          setSelectedCategories={setSelectedCategoriesTitles} // allow updating selected categories
          viewModeButton={viewModeButton}
        />
        <div className="flex-grow bg-white shadow-md rounded-lg p-4" data-testid="map-component-container">
          <MapComponent
            markers={filteredMarkers}
            startPosition={startPosition}
            viewMode={viewMode}
          />
        </div>
      </div>
    </MainLayout>
  );
}
