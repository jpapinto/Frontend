import { useNavigate } from "react-router-dom";
import { CheckboxFilter, MainLayout, MapComponent } from "../components";
import { useEffect, useState } from "react";

export default function ServiceStationsMapPage() {
  const SLOW_LABEL = "Slow";
  const MEDIUM_LABEL = "Medium";
  const FAST_LABEL = "Fast";
  const SLOW_CHARGING_POWER = "10 kW";
  const MEDIUM_CHARGING_POWER = "20 kW";
  const FAST_CHARGING_POWER = "30 kW";
  const LATITUDE_DEFAULT = 40.643605;
  const LONGITUDE_DEFAULT = -8.647361;
  const ZOOM_DEFAULT = 13;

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
  const [filteredMarkers, setFilteredMarkers] = useState<any[]>([]);

  const handleNavigateToBooking = (stationID: string, stationName: string, address: string) => { 
    navigate("/booking", 
      { 
        state: { 
          stationID: stationID,
          stationName: stationName,
          address: address,
          chargingSpeedsSelected: selectedCategoriesTitles,
        }
      }
    );};

  const rawStations = [
    { latlng: { latitude: 40.613605, longitude: -8.647361 }, address: "CICECO – Instituto de Materiais de Aveiro", title: "Station 1", stationID: "1", category: "Slow" },
    { latlng: { latitude: 40.623605, longitude: -8.647361 }, address: "Avenida Dr. Lourenço Peixinho, 154", title: "Station 2", stationID: "2", category: "Medium" },
    { latlng: { latitude: 40.6343605, longitude: -8.647361 }, address: "Avenida 25 de Abril, 19B", title: "Station 3", stationID: "3", category: "Fast" },
    { latlng: { latitude: 40.643205, longitude: -8.657361 }, address: "Rua do Poço do Bolhão, nº 12, 2º Esq.", title: "Station 4", stationID: "4", category: "Slow" },
    { latlng: { latitude: 40.623605, longitude: -8.637361 }, address: "Rua João Mendonça, 7, 1º Dto.", title: "Station 5", stationID: "5", category: "Medium" },
  ];

  const allStations = rawStations.map((station) => ({
    ...station,
    callable: () => handleNavigateToBooking(station.stationID, station.title, station.address),
  }));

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

  // Filter markers based on selected categories
  useEffect(() => {
    const filtered = allStations.filter(station => selectedCategoriesTitles.includes(station.category));
    setFilteredMarkers(filtered);

    localStorage.setItem("selectedCategories", JSON.stringify(selectedCategoriesTitles));
  }, [selectedCategoriesTitles]);

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row min-h-screen bg-gray-100 p-2 gap-2">
        <CheckboxFilter
          categories={categoriesTitles}
          descriptions={descriptions}
          selectedCategories={selectedCategoriesTitles} // pass selected categories
          setSelectedCategories={setSelectedCategoriesTitles} // allow updating selected categories
          viewModeButton={viewModeButton}
        />
        <div className="flex-grow bg-white shadow-md rounded-lg p-4">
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
