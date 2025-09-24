import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { useNavigate, useSearchParams } from 'react-router-dom';
import 'leaflet/dist/leaflet.css';
import { useCities } from '../contexts/CitiesContext';
import { FaExpand, FaCompress } from "react-icons/fa";
import { MdLayers } from "react-icons/md"; // for map toggle button

// Small helper to move map dynamically
function ChangeMapView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.flyTo(center, 12); // zoom=12
    }
  }, [center, map]);
  return null;
}

function Map() {
  const [mapPosition, setPosition] = useState([33.7062, 69.3831]);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isSatellite, setIsSatellite] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { cities } = useCities();

  const lat = searchParams.get("lat");
  const lng = searchParams.get("lng");

  // update mapPosition when lat/lng change
  useEffect(() => {
    if (lat && lng) {
      setPosition([parseFloat(lat), parseFloat(lng)]);
    }
  }, [lat, lng]);

  return (
    <div
      className={`flex justify-center items-center bg-gray-500 ${
        isFullScreen ? "fixed top-0 left-0 w-screen h-screen z-50" : "h-[100vh-3rem] w-3/4"
      }`}
    >
      <div
        className={`relative w-full h-full md:w-100 lg:w-[500px] md:h-[90vh] bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 ${
          isFullScreen ? "rounded-none w-full h-full" : "cursor-pointer hover:shadow-2xl"
        }`}
        onClick={() => !isFullScreen && navigate("form")}
      >
        {/* Fullscreen toggle button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsFullScreen(!isFullScreen);
          }}
          className="absolute top-3 right-3 z-[1000] bg-white rounded-full shadow-md p-2 hover:bg-gray-100 transition"
        >
          {isFullScreen ? (
            <FaCompress className="w-5 h-5 text-gray-700" />
          ) : (
            <FaExpand className="w-5 h-5 text-gray-700" />
          )}
        </button>

        {/* Map style toggle button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setIsSatellite(!isSatellite);
          }}
          className="absolute top-3 left-3 z-[1000] bg-white rounded-full shadow-md p-2 hover:bg-gray-100 transition"
        >
          <MdLayers className="w-5 h-5 text-gray-700" />
        </button>

        <MapContainer
          center={mapPosition}
          zoom={5}
          scrollWheelZoom={false}
          className="w-full h-full"
        >
          {/* Toggle between Normal OSM and Satellite Esri */}
          {isSatellite ? (
            <TileLayer
              attribution='Tiles © Esri — Source: Esri, i-cubed, USDA, USGS, AEX, GeoEye, Getmapping, Aerogrid, IGN, IGP, UPR-EGP, and the GIS User Community'
              url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
            />
          ) : (
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
          )}

          {/* auto move when mapPosition changes */}
          <ChangeMapView center={mapPosition} />

          {cities.map((city) => (
            <Marker
              position={[city.position.lat, city.position.lng]}
              key={city.id}
            >
              <Popup>
                <span>{city.emoji}</span> <span>{city.cityName}</span>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}

export default Map;
