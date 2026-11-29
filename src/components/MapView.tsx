import { Fragment, useEffect, useState } from "react";

import {
  Circle,
  GeoJSON,
  LayersControl,
  MapContainer,
  Marker,
  Popup,
  TileLayer,
  useMap
} from "react-leaflet";

import { useLocation } from "react-router-dom";
import L from "leaflet";

import {
  ORIGIN,
  ORIGIN_NAME,
  trails,
  type Trail
} from "../data/trails";

interface MapViewProps {
  userPosition?: [number, number] | null;
  userAccuracy?: number | null;
}

interface RouteLayer {
  id: string;
  name: string;
  data: any;
  color: string;
  trail: Trail;
}

const ROUTE_COLORS: Record<string, string> = {
  tetir: "#f49a12",
  "rio-cabras": "#1685ff",
  casillas: "#269b63"
};

// ICONO DEL PARQUE TECNOLÓGICO
const startIcon = L.divIcon({
  className: "custom-map-icon start-map-icon",
  html: '<span aria-hidden="true"></span>',
  iconSize: [26, 26],
  iconAnchor: [13, 13]
});

// ICONO DE TU UBICACIÓN
const userIcon = L.divIcon({
  className: "custom-map-icon user-map-icon",
  html: '<span aria-hidden="true"></span>',
  iconSize: [26, 26],
  iconAnchor: [13, 13]
});

// ICONO DEL INICIO DEL TRACK GPS
const trackStartIcon = L.divIcon({
  className: "custom-map-icon track-map-icon",
  html: '<span aria-hidden="true"></span>',
  iconSize: [22, 22],
  iconAnchor: [11, 11]
});

// ICONO DE LOS PUNTOS DE INTERÉS
const pointOfInterestIcon = L.divIcon({
  className: "custom-map-icon poi-map-icon",
  html: '<span aria-hidden="true">i</span>',
  iconSize: [25, 25],
  iconAnchor: [12, 12]
});

/**
 * CONTROL DE CÁMARA DEL MAPA
 *
 * Si hay una ubicación GPS, centra el mapa en el usuario.
 * Si no hay ubicación, muestra las rutas y el origen obligatorio.
 */
function MapCamera({
  routes,
  userPosition
}: {
  routes: RouteLayer[];
  userPosition?: [number, number] | null;
}) {
  const map = useMap();

  useEffect(() => {
    // PRIORIZAMOS LA UBICACIÓN DEL USUARIO
    if (userPosition) {
      map.setView(userPosition, 16, {
        animate: true
      });
    }

    // SI NO HAY GPS, MOSTRAMOS TODAS LAS RUTAS
    else if (routes.length > 0) {
      const routeLayers = routes.map((route) =>
        L.geoJSON(route.data)
      );

      const group = L.featureGroup(routeLayers);
      const bounds = group.getBounds();

      bounds.extend(ORIGIN);

      routes.forEach((route) => {
        bounds.extend(route.trail.gpsStart);
        bounds.extend(route.trail.gpsEnd);

        route.trail.pointsOfInterest.forEach((point) => {
          bounds.extend(point.position);
        });
      });

      if (bounds.isValid()) {
        map.fitBounds(bounds, {
          padding: [35, 35],
          maxZoom: 14
        });
      }
    } else {
      map.setView(ORIGIN, 13);
    }

    // ACTUALIZAR DIMENSIONES DEL MAPA
    const frame = window.requestAnimationFrame(() => {
      map.invalidateSize();
    });

    return () => window.cancelAnimationFrame(frame);

  }, [
    map,
    routes,
    userPosition?.[0],
    userPosition?.[1]
  ]);

  return null;
}

// COMPROBAR QUE EL ARCHIVO ES GEOJSON
function isGeoJSON(value: unknown): boolean {
  if (!value || typeof value !== "object") {
    return false;
  }

  const data = value as {
    type?: string;
    features?: unknown;
  };

  return (
    (
      data.type === "FeatureCollection" &&
      Array.isArray(data.features)
    ) ||
    data.type === "Feature"
  );
}

// COMPONENTE PRINCIPAL DEL MAPA
export default function MapView({
  userPosition = null,
  userAccuracy = null
}: MapViewProps) {
  const location = useLocation();

  const [routes, setRoutes] = useState<RouteLayer[]>([]);
  const [loading, setLoading] = useState(true);
  const [routeError, setRouteError] = useState("");

  // CARGAR LAS RUTAS GEOJSON
  useEffect(() => {
    let active = true;

    const routeId = location.pathname.startsWith("/ruta/")
      ? location.pathname.split("/")[2]
      : null;

    const selectedTrails = routeId
      ? trails.filter((trail) => trail.id === routeId)
      : trails;

    if (selectedTrails.length === 0) {
      setRoutes([]);
      setRouteError(
        "No se ha encontrado el trazado de esta ruta."
      );
      setLoading(false);

      return () => {
        active = false;
      };
    }

    setLoading(true);
    setRouteError("");

    // allSettled evita que un archivo defectuoso bloquee los demás.
    Promise.allSettled(
      selectedTrails.map(async (trail) => {
        const response = await fetch(trail.geojson);

        if (!response.ok) {
          throw new Error(
            `No se pudo cargar ${trail.geojson}`
          );
        }

        const data: unknown = await response.json();

        if (!isGeoJSON(data)) {
          throw new Error(
            `El archivo ${trail.geojson} no contiene GeoJSON válido.`
          );
        }

        return {
          id: trail.id,
          name: trail.area,
          data,
          color: ROUTE_COLORS[trail.id] ?? "#f49a12",
          trail
        } as RouteLayer;
      })
    ).then((results) => {
      if (!active) return;

      const successfulRoutes = results
        .filter(
          (
            result
          ): result is PromiseFulfilledResult<RouteLayer> =>
            result.status === "fulfilled"
        )
        .map((result) => result.value);

      const failedRoutes = results.filter(
        (result) => result.status === "rejected"
      );

      setRoutes(successfulRoutes);
      setLoading(false);

      if (failedRoutes.length > 0) {
        console.error(
          "Error cargando GeoJSON:",
          failedRoutes
        );

        setRouteError(
          "No se han podido cargar todos los trazados. Los recorridos disponibles sí se muestran en el mapa."
        );
      }
    });

    return () => {
      active = false;
    };

  }, [location.pathname]);

  return (
    <section
      className="map-wrapper"
      aria-label="Mapa y trazados de senderismo"
    >
      {loading && (
        <p
          className="status"
          role="status"
          aria-live="polite"
        >
          Cargando recorridos GPS...
        </p>
      )}

      {routeError && (
        <p className="warning" role="alert">
          {routeError}
        </p>
      )}

      <div
        className="map-frame"
        role="region"
        aria-label="Mapa interactivo de Fuerteventura. Usa las flechas para desplazarte y los controles para cambiar el zoom."
      >
        <MapContainer
          center={ORIGIN}
          zoom={13}
          scrollWheelZoom={true}
          keyboard={true}
          className="map"
        >
          <MapCamera
            routes={routes}
            userPosition={userPosition}
          />

          {/* CAPAS DEL MAPA */}
          <LayersControl position="topright">
            <LayersControl.BaseLayer
              checked
              name="Mapa callejero"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a>'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
            </LayersControl.BaseLayer>

            <LayersControl.BaseLayer name="Satélite">
              <TileLayer
                attribution='Tiles &copy; <a href="https://www.esri.com/" target="_blank" rel="noreferrer">Esri</a>'
                url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
              />
            </LayersControl.BaseLayer>
          </LayersControl>

          {/* PARQUE TECNOLÓGICO */}
          <Marker
            position={ORIGIN}
            icon={startIcon}
            keyboard
            title={ORIGIN_NAME}
          >
            <Popup>
              <strong>{ORIGIN_NAME}</strong>
              <br />
              Punto de inicio obligatorio
              <br />
              28.52365, -13.89290
            </Popup>
          </Marker>

          {/* UBICACIÓN GPS DEL USUARIO */}
          {userPosition && (
            <>
              {userAccuracy !== null && userAccuracy > 0 && (
                <Circle
                  center={userPosition}
                  radius={userAccuracy}
                  pathOptions={{
                    color: "#1685ff",
                    fillColor: "#1685ff",
                    fillOpacity: 0.12,
                    weight: 2
                  }}
                />
              )}

              <Marker
                position={userPosition}
                icon={userIcon}
                keyboard
                title="Tu ubicación GPS actual"
              >
                <Popup>
                  <strong>Tu ubicación actual</strong>
                  <br />
                  Latitud: {userPosition[0].toFixed(6)}
                  <br />
                  Longitud: {userPosition[1].toFixed(6)}

                  {userAccuracy !== null && (
                    <>
                      <br />
                      Precisión aproximada:{" "}
                      {Math.round(userAccuracy)} m
                    </>
                  )}
                </Popup>
              </Marker>
            </>
          )}

          {/* INICIO ORIGINAL Y PUNTOS DE INTERÉS */}
          {routes.map((route) => (
            <Fragment key={`route-markers-${route.id}`}>
              <Marker
                position={route.trail.gpsStart}
                icon={trackStartIcon}
                keyboard
                title="Inicio del track GPS original"
              >
                <Popup>
                  <strong>Inicio del track GPS aportado</strong>
                  <br />
                  La conexión con el Parque Tecnológico es una línea recta
                  provisional y debe verificarse por caminos reales.
                </Popup>
              </Marker>

              {route.trail.pointsOfInterest.map((point) => (
                <Marker
                  key={point.id}
                  position={point.position}
                  icon={pointOfInterestIcon}
                  keyboard
                  title={point.name}
                >
                  <Popup>
                    <strong>{point.name}</strong>
                    <br />
                    {point.description}
                    <br />
                    <small>
                      Fuente: {point.source}
                    </small>
                  </Popup>
                </Marker>
              ))}
            </Fragment>
          ))}

          {/* TRACKS GPS EN FORMATO GEOJSON */}
          {routes.map((route) => (
            <GeoJSON
              key={route.id}
              data={route.data}
              style={(feature) => {
                if (
                  feature?.properties?.kind ===
                  "unverified-connection"
                ) {
                  return {
                    color: route.color,
                    weight: 4,
                    opacity: 0.95,
                    dashArray: "7 9"
                  };
                }

                return {
                  color: route.color,
                  weight: 5,
                  opacity: 0.95
                };
              }}
              onEachFeature={(feature, layer) => {
                const featureName = feature.properties?.name;
                const note = feature.properties?.note;

                if (featureName) {
                  const content =
                    document.createElement("div");

                  const title =
                    document.createElement("strong");

                  title.textContent = String(featureName);
                  content.appendChild(title);

                  if (note) {
                    const description =
                      document.createElement("p");

                    description.textContent = String(note);
                    content.appendChild(description);
                  }

                  layer.bindPopup(content);
                }
              }}
            />
          ))}
        </MapContainer>
      </div>

      {/* LEYENDA */}
      <div
        className="map-legend"
        aria-label="Leyenda del mapa"
      >
        <span>
          <i
            className="legend-origin"
            aria-hidden="true"
          />
          Inicio obligatorio
        </span>

        <span>
          <i
            className="legend-track"
            aria-hidden="true"
          />
          Track GPS original
        </span>

        <span>
          <i
            className="legend-connection"
            aria-hidden="true"
          />
          Conexión recta pendiente de verificar
        </span>

        <span>
          <i
            className="legend-poi"
            aria-hidden="true"
          >
            i
          </i>
          Punto de interés
        </span>
      </div>

      {/* COLORES DE LAS RUTAS */}
      {routes.length > 1 && (
        <div
          className="route-legend"
          aria-label="Colores de las rutas"
        >
          {routes.map((route) => (
            <span key={route.id}>
              <i
                aria-hidden="true"
                style={{
                  backgroundColor: route.color
                }}
              />
              {route.name}
            </span>
          ))}
        </div>
      )}
    </section>
  );
}