import { useNavigate } from "react-router-dom";
import { CheckboxFilter, MainLayout, MapComponent } from "../components";
// import { useAuth } from "../contexts/AuthContext";
// import {
//   getOrganizationsCategories,
//   getIncidentsMap,
//   OrganizationCategoriesResponse,
// } from "../api";
import { useEffect, useState } from "react";

export default function ServiceStationsMapPage() {
  const navigate = useNavigate();
  // const { axiosInstance } = useAuth();
  const [categoriesTitles, setCategoriesTitles] = useState<string[]>([]);
  const [descriptions, setDescriptions] = useState<Record<string, string>>({});
  const [selectedCategoriesTitles, setSelectedCategoriesTitles] = useState<
    string[]
  >(
    localStorage.getItem("selectedCategories")
      ? JSON.parse(localStorage.getItem("selectedCategories") || "[]")
      : []
  );
  const [markersData, setMarkersData] = useState<
    {
      latlng: { latitude: number; longitude: number };
      title: string;
      stationID: string;
      callable: () => void;
    }[]
  >([]);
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
        viewMode === "markers"
          ? "bg-blue-600 hover:bg-blue-700"
          : "bg-blue-800 hover:bg-blue-900"
      }`}
      onClick={() => {
        setViewMode(viewMode === "markers" ? "heatmap" : "markers");
        localStorage.setItem(
          "viewMode",
          viewMode === "markers" ? "heatmap" : "markers"
        );
      }}
    >
      {viewMode === "markers" ? "Show Heatmap" : "Show Markers"}
    </button>
  );

  // Hardcoded data for demonstration purposes
  const categoryNames = [
    "Slow",
    "Medium",
    "Fast"
  ];
  const descriptionNames = [
    "Slow charging stations - below 7kW",
    "Medium charging stations - between 7kW and 22kW",
    "Fast charging stations - above 22kW"
  ];

  useEffect(() => {
    setCategoriesTitles(categoryNames);
    setDescriptions(
      descriptionNames.reduce((acc, name, index) => {
        acc[categoryNames[index]] = name;
        return acc;
      }, {} as Record<string, string>)
    );
    setMarkersData([
      {
        latlng: { latitude: 40.613605, longitude: -8.647361 },
        title: "Station 1",
        stationID: "1",
        callable: () => {
          navigate("/station/1");
        },
      },
      {
        latlng: { latitude: 40.623605, longitude: -8.647361 },
        title: "Station 2",
        stationID: "2",
        callable: () => {
          navigate("/station/2");
        },
      },
      {
        latlng: { latitude: 40.6343605, longitude: -8.647361 },
        title: "Station 3",
        stationID: "3",
        callable: () => {
          navigate("/station/3");
        },
      },
      {
        latlng: { latitude: 40.643205, longitude: -8.657361 },
        title: "Station 4",
        stationID: "4",
        callable: () => {
          navigate("/station/4");
        },
      },
      {
        latlng: { latitude: 40.623605, longitude: -8.637361 },
        title: "Station 5",
        stationID: "5",
        callable: () => {
          navigate("/station/5");
        },
      },
      {
        latlng: { latitude: 40.621605, longitude: -8.637361 },
        title: "Station 6",
        stationID: "6",
        callable: () => {
          navigate("/station/6");
        },
      },
      {
        latlng: { latitude: 40.620605, longitude: -8.637361 },
        title: "Station 7",
        stationID: "7",
        callable: () => {
          navigate("/station/7");
        },
      },
      {
        latlng: { latitude: 40.620605, longitude: -8.637361 },
        title: "Station 8",
        stationID: "8",
        callable: () => {
          navigate("/station/8");
        },
      },
      {
        latlng: { latitude: 40.620605, longitude: -8.637361 },
        title: "Station 9",
        stationID: "9",
        callable: () => {
          navigate("/station/9");
        },
      },

    ]);
  }, [navigate]);

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row min-h-screen bg-gray-100 p-4 gap-4">
        <CheckboxFilter
          categories={categoriesTitles}
          descriptions={descriptions}
          selectedCategories={selectedCategoriesTitles} // pass selected categories
          setSelectedCategories={setSelectedCategoriesTitles} // allow updating selected categories
          viewModeButton={viewModeButton}
        />
        <div className="flex-grow bg-white shadow-md rounded-lg p-4">
          <MapComponent
            markers={markersData}
            startPosition={startPosition}
            viewMode={viewMode}
          />
        </div>
      </div>
    </MainLayout>
  );
}
