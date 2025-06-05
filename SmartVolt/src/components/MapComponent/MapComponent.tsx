import React, { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import { IoPaperPlaneSharp } from "react-icons/io5";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import "leaflet.heat";
import markerIconPng from "../../assets/icons/marker.png";

// If using Vite, ensure vite.config.ts includes: assetsInclude: ['**/*.png']
// If using Webpack, ensure file-loader or asset modules are configured for images
// import { useAuth } from "../../contexts/AuthContext";

declare module "leaflet" {
  namespace heatLayer {
    interface HeatLayerOptions {
      radius?: number;
      blur?: number;
      maxZoom?: number;
      gradient?: { [key: number]: string };
    }
  }

  function heatLayer(
    latlngs: [number, number, number][],
    options?: heatLayer.HeatLayerOptions
  ): Layer;
}

interface CustomMarker {
  latlng: {
    latitude: number;
    longitude: number;
  };
  title: string;
  stationID: string;
  address: string;
  callable: () => void;
}

interface MapComponentProps {
  markers: CustomMarker[];
  startPosition: {
    latitude: number;
    longitude: number;
    zoom: number;
  };
  viewMode: "markers" | "heatmap";
}

// Component to add the heatmap layer to the map
const HeatmapLayer: React.FC<{ markers: CustomMarker[] }> = ({ markers }) => {
  const map = useMap();

  useEffect(() => {
    const heatPoints = markers.map((marker) => [
      marker.latlng.latitude,
      marker.latlng.longitude,
      1.0,
    ]) as [number, number, number][];

    const heatLayer = L.heatLayer(heatPoints, {
      radius: 25,
      blur: 18,
      maxZoom: 15, // Cap when heat fades
      gradient: {
        // Custom color ramp
        0.2: "blue",
        0.6: "lime",
        0.8: "orange",
        1.0: "red",
      },
    });
    heatLayer.addTo(map);

    return () => {
      map.removeLayer(heatLayer);
    };
  }, [markers, map]);

  return null;
};

const defaultBlueMarker = L.icon({
  iconUrl: markerIconPng,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const MapComponent: React.FC<MapComponentProps> = ({
  markers,
  startPosition,
  viewMode,
}) => {
  // const { axiosInstance } = useAuth();
  const [markerIcons, setMarkerIcons] = useState<Record<string, L.Icon>>({});

  useEffect(() => {
    const icons: Record<string, L.Icon> = {};
    markers.forEach((marker) => {
      icons[marker.stationID] = L.icon({
        iconUrl: defaultBlueMarker.options.iconUrl || "",
        iconSize: [75, 82], // <- Better size
        iconAnchor: [36, 50], // <- Center bottom point
        popupAnchor: [1, -32],
        className: "rounded-lg",
        crossOrigin: "anonymous",
      });
    });
    setMarkerIcons(icons);
  }, [markers]);

  const MapMemoryWrapper: React.FC = () => {
    const map = useMap();

    useEffect(() => {
      const handleMove = () => {
        localStorage.setItem("latitude", map.getCenter().lat.toString());
        localStorage.setItem("longitude", map.getCenter().lng.toString());
      };

      map.on("moveend", handleMove);

      const handleZoomEnd = () => {
        localStorage.setItem("zoom", map.getZoom().toString());
      };

      map.on("zoomend", handleZoomEnd);

      return () => {
        map.off("moveend", handleMove);
        map.off("zoomend", handleZoomEnd);
      };
    }, [map]);

    return null;
  };

  const handleViewDirections = (latitude: number, longitude: number) => {
    const googleMapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;
    window.open(googleMapsUrl, "_blank");
  };

  return (
    <MapContainer
      center={[startPosition.latitude, startPosition.longitude]}
      zoom={startPosition.zoom}
      scrollWheelZoom={true}
      className="w-full h-full rounded-lg shadow-md"
    >
      <MapMemoryWrapper></MapMemoryWrapper>
      <TileLayer
        data-testid="station-map-container"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />

      {viewMode === "heatmap" && (
        <HeatmapLayer markers={markers} data-testid="heatmap-layer" />
      )}

      {viewMode === "markers" &&
        markers.map((marker, index) => (
          <Marker
            key={index}
            position={[marker.latlng.latitude, marker.latlng.longitude]}
            icon={markerIcons[marker.stationID] || defaultBlueMarker}
            data-testid={`station-marker-${marker.stationID}`}
          >
            <Popup>
              <div
                className="text-center"
                data-testid={`station-popup-${marker.stationID}`}
              >
                <h2
                  className="font-bold"
                  data-testid={`station-popup-title-${marker.stationID}`}
                >
                  {marker.title}
                </h2>
                <p data-testid={`station-popup-address-${marker.stationID}`}>
                  {marker.address}
                </p>
                <div className="mt-1 flex items-center justify-center gap-2">
                  <button
                    className="mt-1 px-3 py-1 bg-blue-800 text-white hover:bg-blue-700 rounded-md"
                    onClick={marker.callable}
                    data-testid={`station-popup-view-details-button-${marker.stationID}`}
                  >
                    {"View Details"}
                  </button>
                  <IoPaperPlaneSharp
                    className="text-blue-800 hover:text-blue-600 cursor-pointer text-xl"
                    onClick={() => handleViewDirections(marker.latlng.latitude, marker.latlng.longitude)}
                  />
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
    </MapContainer>
  );
};

export default MapComponent;
