import { useEffect } from "react";

import {
  Circle,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap
} from "react-leaflet";

import L from "leaflet";

interface CurrentLocationMapProps {
  position: [number, number];
  accuracy: number | null;
}

// ICONO DE TU UBICACIÓN
const currentUserIcon = L.divIcon({
  className: "custom-map-icon user-map-icon",
  html: '<span aria-hidden="true"></span>',
  iconSize: [26, 26],
  iconAnchor: [13, 13]
});

// MANTENER EL MAPA CENTRADO EN TI
function FollowCurrentPosition({
  position
}: {
  position: [number, number];
}) {
  const map = useMap();

  useEffect(() => {
    map.setView(position, 17, {
      animate: true
    });

    const frame = window.requestAnimationFrame(() => {
      map.invalidateSize();
    });

    return () => {
      window.cancelAnimationFrame(frame);
    };
  }, [map, position[0], position[1]]);

  return null;
}

// MAPA EXCLUSIVO DE UBICACIÓN
export default function CurrentLocationMap({
  position,
  accuracy
}: CurrentLocationMapProps) {
  return (
    <div className="current-location-map-wrapper">
      <MapContainer
        center={position}
        zoom={17}
        scrollWheelZoom={true}
        keyboard={true}
        className="map"
      >
        <FollowCurrentPosition position={position} />

        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        {/* CÍRCULO DE PRECISIÓN GPS */}
        {accuracy !== null && accuracy > 0 && (
          <Circle
            center={position}
            radius={accuracy}
            pathOptions={{
              color: "#1685ff",
              fillColor: "#1685ff",
              fillOpacity: 0.12,
              weight: 2
            }}
          />
        )}

        {/* MARCADOR ACTUAL */}
        <Marker
          position={position}
          icon={currentUserIcon}
          keyboard
          title="Tu ubicación GPS actual"
        >
          <Popup>
            <strong>Estás aquí</strong>

            <br />

            Latitud: {position[0].toFixed(6)}

            <br />

            Longitud: {position[1].toFixed(6)}

            {accuracy !== null && (
              <>
                <br />
                Precisión aproximada: {Math.round(accuracy)} m
              </>
            )}
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}