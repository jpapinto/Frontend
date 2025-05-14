import { useNavigate } from "react-router-dom";
import { CheckboxFilter, MainLayout, MapComponent } from "../components";
import { useEffect, useState } from "react";

export default function ServiceStationsMapPage() {
  const navigate = useNavigate();
  const [categoriesTitles] = useState<string[]>(["Slow", "Medium", "Fast"]);
  const [descriptions] = useState<Record<string, string>>({
    Slow: "Slow charging stations - below 7kW",
    Medium: "Medium charging stations - between 7kW and 22kW",
    Fast: "Fast charging stations - above 22kW",
  });
  
  const [selectedCategoriesTitles, setSelectedCategoriesTitles] = useState<string[]>(
  localStorage.getItem("selectedCategories")
    ? JSON.parse(localStorage.getItem("selectedCategories") || "[]")
    : ["Slow", "Medium", "Fast"] // Start with all selected
  );
  const [filteredMarkers, setFilteredMarkers] = useState<any[]>([]);

  const allStations = [
    { latlng: { latitude: 40.613605, longitude: -8.647361 }, title: "Station 1", stationID: "1", category: "Slow", callable: () => navigate("/station/1") },
    { latlng: { latitude: 40.623605, longitude: -8.647361 }, title: "Station 2", stationID: "2", category: "Medium", callable: () => navigate("/station/2") },
    { latlng: { latitude: 40.6343605, longitude: -8.647361 }, title: "Station 3", stationID: "3", category: "Fast", callable: () => navigate("/station/3") },
    { latlng: { latitude: 40.643205, longitude: -8.657361 }, title: "Station 4", stationID: "4", category: "Slow", callable: () => navigate("/station/4") },
    { latlng: { latitude: 40.623605, longitude: -8.637361 }, title: "Station 5", stationID: "5", category: "Medium", callable: () => navigate("/station/5") },
  ];

  const [viewMode, setViewMode] = useState<"markers" | "heatmap">(
    localStorage.getItem("viewMode") === "markers" ? "markers" : "heatmap"
  );

  const startPosition = {
    latitude: parseFloat(localStorage.getItem("latitude") ?? "40.643605"),
    longitude: parseFloat(localStorage.getItem("longitude") ?? "-8.647361"),
    zoom: parseInt(localStorage.getItem("zoom") ?? "13"),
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
