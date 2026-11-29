import { useEffect, useMemo, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Route,
  Routes,
  useParams
} from "react-router-dom";

import MapView from "./components/MapView";
import CurrentLocationMap from "./components/CurrentLocationMap";

import {
  ORIGIN,
  ORIGIN_ADDRESS,
  ORIGIN_NAME,
  distanceBetweenKm,
  trails
} from "./data/trails";

// CABECERA
function Header() {
  return (
    <header className="header">
      <Link to="/" className="brand" aria-label="Fuerteventura Trails, inicio">
        <b aria-hidden="true">⌁</b>
        <span>
          Fuerteventura
          <br />
          Trails
        </span>
      </Link>

      <nav aria-label="Navegación principal">
        <NavLink to="/" end>Inicio</NavLink>
        <NavLink to="/rutas">Rutas</NavLink>
        <NavLink to="/mapa">Mapa</NavLink>
        <NavLink to="/sobre">Sobre el proyecto</NavLink>
      </nav>

      <Link className="button small" to="/rutas">
        Explorar rutas →
      </Link>
    </header>
  );
}

// PIE DE PÁGINA
function Footer() {
  return (
    <footer className="footer">
      <strong>⌁ Fuerteventura Trails</strong>

      <a
        href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es"
        target="_blank"
        rel="noreferrer"
      >
        Contenidos originales propios: CC BY-NC-SA 4.0
      </a>

      <a href="/LICENSE">Código: MIT</a>

      <span>
        Cartografía:{" "}
        <a
          href="https://www.openstreetmap.org/copyright"
          target="_blank"
          rel="noreferrer"
        >
          OpenStreetMap
        </a>
        {" y "}
        <a
          href="https://www.esri.com/"
          target="_blank"
          rel="noreferrer"
        >
          Esri
        </a>
      </span>
    </footer>
  );
}

// TARJETA DE RUTA
function Card({
  trail
}: {
  trail: (typeof trails)[number];
}) {
  return (
    <article className="card">
      <Link to={`/ruta/${trail.id}`} className="photo">
        <img
          src={trail.image}
          alt={trail.imageAlt}
          loading="lazy"
        />

        <span
          className={`badge ${trail.difficulty === "Fácil" ? "easy" : ""}`}
        >
          {trail.difficulty} · provisional
        </span>
      </Link>

      <div className="cardbody">
        <h3>
          <Link to={`/ruta/${trail.id}`}>
            {trail.name}
          </Link>
        </h3>

        <div className="stats">
          <span>♧ {trail.trackDistance.toFixed(2)} km GPS</span>
          <span>↗ Desnivel N/D</span>
        </div>
      </div>
    </article>
  );
}

// INICIO
function Home() {
  return (
    <>
      <section className="hero" aria-labelledby="home-title">
        <div className="heroText">
          <small>DESCUBRE LA ISLA A TU RITMO</small>

          <h1 id="home-title">
            Rutas de senderismo en <em>Fuerteventura</em>
          </h1>

          <p>
            Explora la isla a través de rutas de senderismo,
            descubre sus paisajes y disfruta de la naturaleza majorera.
          </p>

          <div className="heroActions">
            <Link className="button" to="/rutas">
              ⌖ Explorar rutas →
            </Link>

            <Link className="button outline" to="/mapa">
              Ver mapa
            </Link>
          </div>
        </div>
      </section>

      <main className="section">
        <div className="heading">
          <div>
            <small className="eyebrow">
              ELIGE TU PRÓXIMA AVENTURA
            </small>

            <h2>Rutas destacadas</h2>
          </div>

          <Link to="/rutas">
            Ver todas las rutas →
          </Link>
        </div>

        <div className="grid">
          {trails.map((trail) => (
            <Card key={trail.id} trail={trail} />
          ))}
        </div>

        <p className="warning" role="note">
          Aviso: las conexiones desde el Parque Tecnológico
          están dibujadas en línea recta y todavía no se han
          validado como caminos transitables.
        </p>
      </main>
    </>
  );
}

// LISTADO DE RUTAS
function RoutesPage() {
  const [query, setQuery] = useState("");
  const [difficulty, setDifficulty] = useState("Todas");
  const [distanceRange, setDistanceRange] = useState("Todas");

  const filteredTrails = useMemo(() => {
    return trails.filter((trail) => {
      const searchText =
        `${trail.name} ${trail.area}`.toLowerCase();

      const matchesName = searchText.includes(
        query.trim().toLowerCase()
      );

      const matchesDifficulty =
        difficulty === "Todas" ||
        trail.difficulty === difficulty;

      let matchesDistance = true;

      if (distanceRange === "menos-10") {
        matchesDistance = trail.trackDistance < 10;
      } else if (distanceRange === "10-15") {
        matchesDistance =
          trail.trackDistance >= 10 &&
          trail.trackDistance <= 15;
      } else if (distanceRange === "mas-15") {
        matchesDistance = trail.trackDistance > 15;
      }

      return (
        matchesName &&
        matchesDifficulty &&
        matchesDistance
      );
    });
  }, [query, difficulty, distanceRange]);

  return (
    <main className="section page">
      <small className="eyebrow">
        DESCUBRE FUERTEVENTURA
      </small>

      <h1>Explorar rutas</h1>

      <p className="lead">
        Encuentra tu próximo recorrido y descubre los paisajes
        de Fuerteventura.
      </p>

      <div className="filters">
        <label htmlFor="trail-search">
          Buscar ruta

          <input
            id="trail-search"
            type="search"
            placeholder="Nombre de la ruta..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>

        <label htmlFor="trail-difficulty">
          Dificultad provisional

          <select
            id="trail-difficulty"
            value={difficulty}
            onChange={(event) =>
              setDifficulty(event.target.value)
            }
          >
            <option value="Todas">Todas</option>
            <option value="Fácil">Fácil</option>
            <option value="Media">Media</option>
            <option value="Difícil">Difícil</option>
          </select>
        </label>

        <label htmlFor="trail-distance">
          Distancia del track GPS

          <select
            id="trail-distance"
            value={distanceRange}
            onChange={(event) =>
              setDistanceRange(event.target.value)
            }
          >
            <option value="Todas">Todas</option>
            <option value="menos-10">Menos de 10 km</option>
            <option value="10-15">Entre 10 y 15 km</option>
            <option value="mas-15">Más de 15 km</option>
          </select>
        </label>
      </div>

      <p className="status" role="status" aria-live="polite">
        {filteredTrails.length} rutas encontradas.
      </p>

      <div className="grid">
        {filteredTrails.map((trail) => (
          <Card key={trail.id} trail={trail} />
        ))}
      </div>

      {filteredTrails.length === 0 && (
        <p role="status">
          No se han encontrado rutas con esos filtros.
        </p>
      )}
    </main>
  );
}

/*
================================================
COMPONENTE GPS REUTILIZABLE PARA CADA RUTA
================================================
*/

function RouteLocationMap({
  trail
}: {
  trail: (typeof trails)[number];
}) {
  const [position, setPosition] =
    useState<[number, number] | null>(null);

  const [accuracy, setAccuracy] =
    useState<number | null>(null);

  const [message, setMessage] = useState(
    "Activa tu ubicación para mostrar dónde estás respecto a esta ruta."
  );

  const [tracking, setTracking] = useState(false);
  const [loading, setLoading] = useState(false);

  const watchId = useRef<number | null>(null);
  const requestId = useRef(0);

  const fallbackStarted = useRef(false);

  // DISTANCIA ENTRE EL USUARIO Y EL INICIO DEL TRACK GPS
  const distance = useMemo(() => {
    if (!position) return null;

    return distanceBetweenKm(
      position,
      trail.gpsStart
    );
  }, [position, trail.gpsStart]);

  // LIMPIAR SEGUIMIENTO ANTERIOR
  function clearWatch() {
    if (
      watchId.current !== null &&
      navigator.geolocation
    ) {
      navigator.geolocation.clearWatch(
        watchId.current
      );

      watchId.current = null;
    }
  }

  // DETENER SEGUIMIENTO
  function stopTracking(showMessage = true) {
    requestId.current += 1;

    clearWatch();

    setTracking(false);
    setLoading(false);

    fallbackStarted.current = false;

    if (showMessage) {
      setMessage("Seguimiento GPS detenido.");
    }
  }

  // GUARDAR COORDENADAS
  function savePosition(
    result: GeolocationPosition,
    activeRequest: number
  ) {
    if (activeRequest !== requestId.current) return;

    setPosition([
      result.coords.latitude,
      result.coords.longitude
    ]);

    setAccuracy(result.coords.accuracy);

    setLoading(false);

    setMessage(
      "Tu ubicación está activa y se actualiza automáticamente."
    );
  }

  // INICIAR SEGUIMIENTO CONTINUO
  function startWatch(
    activeRequest: number,
    highAccuracy: boolean
  ) {
    if (activeRequest !== requestId.current) return;

    clearWatch();

    watchId.current =
      navigator.geolocation.watchPosition(
        (result) => {
          savePosition(result, activeRequest);
        },

        (error) => {
          if (activeRequest !== requestId.current) return;

          if (error.code === 1) {
            stopTracking(false);

            setMessage(
              "Has denegado el permiso de ubicación. Actívalo en los ajustes de Chrome."
            );

            return;
          }

          // INTENTAR CON PRECISIÓN APROXIMADA
          if (highAccuracy && !fallbackStarted.current) {
            fallbackStarted.current = true;

            setMessage(
              "Probando una ubicación aproximada..."
            );

            startWatch(activeRequest, false);

            return;
          }

          setLoading(false);

          setMessage(
            "No se ha podido obtener tu ubicación. Comprueba los servicios de ubicación de tu dispositivo."
          );
        },

        {
          enableHighAccuracy: highAccuracy,
          timeout: highAccuracy ? 20000 : 45000,
          maximumAge: highAccuracy ? 0 : 15000
        }
      );
  }

  // ACTIVAR / DESACTIVAR GPS
  function locate() {
    if (tracking) {
      stopTracking();
      return;
    }

    if (!window.isSecureContext) {
      setMessage(
        "Necesitas HTTPS o localhost para utilizar la geolocalización."
      );

      return;
    }

    if (!navigator.geolocation) {
      setMessage(
        "Tu navegador no admite la geolocalización."
      );

      return;
    }

    const activeRequest = requestId.current + 1;

    requestId.current = activeRequest;

    fallbackStarted.current = false;

    setTracking(true);
    setLoading(true);

    setMessage(
      "Solicitando permiso GPS..."
    );

    // PRIMERA POSICIÓN
    navigator.geolocation.getCurrentPosition(
      (result) => {
        savePosition(result, activeRequest);

        // CONTINUAR ACTUALIZANDO
        startWatch(activeRequest, true);
      },

      (error) => {
        if (activeRequest !== requestId.current) return;

        if (error.code === 1) {
          stopTracking(false);

          setMessage(
            "Permiso de ubicación denegado. Actívalo en los ajustes del navegador."
          );

          return;
        }

        fallbackStarted.current = true;

        setMessage(
          "Intentando obtener una ubicación aproximada..."
        );

        startWatch(activeRequest, false);
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  }

  // LIMPIAR AL ABANDONAR LA PÁGINA DE LA RUTA
  useEffect(() => {
    return () => {
      requestId.current += 1;

      if (
        watchId.current !== null &&
        navigator.geolocation
      ) {
        navigator.geolocation.clearWatch(
          watchId.current
        );
      }
    };
  }, []);

  return (
    <section className="route-location">
      <div className="map-controls">
        <button
          className="button"
          type="button"
          onClick={locate}
          aria-pressed={tracking}
        >
          {loading
            ? "Buscando ubicación..."
            : tracking
              ? "Detener seguimiento GPS"
              : "⌖ Activar mi ubicación"}
        </button>
      </div>

      {/* INFORMACIÓN GPS */}
      <div
        className="status"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        <p>{message}</p>

        {position && (
          <>
            <p>
              Tu latitud:{" "}
              <strong>{position[0].toFixed(6)}</strong>
            </p>

            <p>
              Tu longitud:{" "}
              <strong>{position[1].toFixed(6)}</strong>
            </p>

            <p>
              Distancia al inicio del track GPS de esta ruta:{" "}
              <strong>{distance?.toFixed(2)} km</strong>
              {" "}en línea recta.
            </p>
          </>
        )}

        {accuracy !== null && (
          <p>
            Precisión GPS aproximada:{" "}
            {Math.round(accuracy)} metros.
          </p>
        )}
      </div>

      {/* MAPA DE LA RUTA Y TU POSICIÓN */}
      <h3>Tu ubicación respecto a esta ruta</h3>

      <MapView
        userPosition={position}
        userAccuracy={accuracy}
      />

      {/* MAPA AMPLIADO DE LA UBICACIÓN */}
      {position && (
        <div className="current-location-panel">
          <h3>Tu ubicación actual</h3>

          <CurrentLocationMap
            position={position}
            accuracy={accuracy}
          />
        </div>
      )}
    </section>
  );
}

// DETALLE DE CADA RUTA
function Detail() {
  const { id } = useParams();

  const trail = trails.find(
    (item) => item.id === id
  );

  if (!trail) {
    return (
      <main className="section page">
        <h1>Ruta no encontrada</h1>

        <Link to="/rutas">
          Volver a las rutas
        </Link>
      </main>
    );
  }

  return (
    <main className="section page">
      <Link to="/rutas" className="backLink">
        ← Volver a las rutas
      </Link>

      <div className="detail">
        <div>
          <small className="eyebrow">
            DETALLE DEL RECORRIDO
          </small>

          <h1>{trail.name}</h1>

          <span
            className={`badge ${trail.difficulty === "Fácil" ? "easy" : ""}`}
          >
            {trail.difficulty} · provisional
          </span>

          <p className="lead">
            {trail.description}
          </p>
        </div>

        <img
          src={trail.image}
          alt={trail.imageAlt}
          loading="lazy"
        />
      </div>

      <div className="detailStats">
        <div>
          <strong>
            {trail.trackDistance.toFixed(2)} km
          </strong>

          <small>
            Longitud del track GPS aportado
          </small>
        </div>

        <div>
          <strong>No disponible</strong>

          <small>
            Desnivel: el archivo no incluye altitud
          </small>
        </div>

        <div>
          <strong>No verificada</strong>

          <small>
            Duración del recorrido completo
          </small>
        </div>
      </div>

      <h2>Descripción</h2>

      <p className="lead">
        {trail.description}
      </p>

      <h2>Puntos de interés</h2>

      <ul>
        {trail.pointsOfInterest.map((point) => (
          <li key={point.id}>
            <strong>{point.name}</strong>
            {" — "}
            {point.description}
          </li>
        ))}
      </ul>

      {/* GPS INDIVIDUAL PARA ESTA RUTA */}
      <h2>Geolocalización</h2>

      <p className="lead">
        Activa tu ubicación para saber dónde te encuentras
        y consultar tu distancia respecto al inicio del
        recorrido GPS de esta ruta.
      </p>

      <RouteLocationMap trail={trail} />

      <p className="warning" role="note">
        Las conexiones desde el Parque Tecnológico son
        provisionales y todavía necesitan validarse como
        caminos transitables.
      </p>
    </main>
  );
}

// SOBRE EL PROYECTO
function About() {
  return (
    <main className="section page">
      <small className="eyebrow">
        CONOCE EL PROYECTO
      </small>

      <h1>Sobre Fuerteventura Trails</h1>

      <p className="lead">
        Un proyecto educativo para descubrir los paisajes
        y las rutas de senderismo de Fuerteventura.
      </p>

      <section className="textAlt">
        <h2>Accesibilidad</h2>

        <p>
          La aplicación incorpora navegación por teclado,
          indicadores de foco, mensajes de estado y una
          alternativa textual al mapa. La conformidad WCAG AA
          debe confirmarse con una auditoría automática y
          pruebas manuales.
        </p>

        <h2>Licencias</h2>

        <p>
          Los contenidos originales del proyecto se proponen
          bajo la licencia{" "}
          <a
            href="https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es"
            target="_blank"
            rel="noreferrer"
          >
            Creative Commons BY-NC-SA 4.0
          </a>.
          El código fuente utiliza la licencia MIT.
        </p>

        <h2>Cartografía</h2>

        <p>
          El mapa callejero utiliza OpenStreetMap.
          La vista satélite utiliza Esri World Imagery.
        </p>

        <h2>Autoría y registro</h2>

        <p>
          Autor/a: completa aquí tu nombre antes de registrar
          el proyecto. El registro de Safe Creative y su
          certificado PDF deben añadirse después de realizar
          el trámite.
        </p>
      </section>
    </main>
  );
}

// APLICACIÓN PRINCIPAL
export default function App() {
  return (
    <>
      <a className="skip" href="#main">
        Saltar al contenido
      </a>

      <Header />

      <div id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/rutas" element={<RoutesPage />} />

          <Route path="/mapa" element={<MapPage />} />

          <Route path="/ruta/:id" element={<Detail />} />

          <Route path="/sobre" element={<About />} />

          <Route
            path="*"
            element={
              <main className="section page">
                <h1>Página no encontrada</h1>

                <Link to="/">
                  Volver al inicio
                </Link>
              </main>
            }
          />
        </Routes>
      </div>

      <Footer />
    </>
  );
}

// MAPA GENERAL CON GEOLOCALIZACIÓN
function MapPage() {
  const [position, setPosition] =
    useState<[number, number] | null>(null);

  const [accuracy, setAccuracy] =
    useState<number | null>(null);

  const [lastUpdate, setLastUpdate] =
    useState<string | null>(null);

  const [message, setMessage] = useState(
    "Pulsa Activar mi ubicación para comenzar."
  );

  const [tracking, setTracking] = useState(false);
  const [loading, setLoading] = useState(false);

  const watchId = useRef<number | null>(null);
  const requestId = useRef(0);
  const fallbackStarted = useRef(false);

  const distance = useMemo(() => {
    if (!position) return null;

    return distanceBetweenKm(ORIGIN, position);
  }, [position]);

  function clearWatch() {
    if (
      watchId.current !== null &&
      navigator.geolocation
    ) {
      navigator.geolocation.clearWatch(watchId.current);
      watchId.current = null;
    }
  }

  function stopTracking(showMessage = true) {
    requestId.current += 1;
    clearWatch();

    setTracking(false);
    setLoading(false);
    fallbackStarted.current = false;

    if (showMessage) {
      setMessage("Seguimiento GPS detenido.");
    }
  }

  function savePosition(
    result: GeolocationPosition,
    activeRequest: number
  ) {
    if (activeRequest !== requestId.current) return;

    setPosition([
      result.coords.latitude,
      result.coords.longitude
    ]);

    setAccuracy(result.coords.accuracy);

    setLastUpdate(
      new Date(result.timestamp).toLocaleTimeString("es-ES")
    );

    setLoading(false);

    setMessage(
      "Seguimiento GPS activo. Tu posición se actualiza automáticamente."
    );
  }

  function startWatch(
    activeRequest: number,
    highAccuracy: boolean
  ) {
    if (activeRequest !== requestId.current) return;

    clearWatch();

    watchId.current =
      navigator.geolocation.watchPosition(
        (result) => savePosition(result, activeRequest),

        (error) => {
          if (activeRequest !== requestId.current) return;

          if (error.code === 1) {
            stopTracking(false);

            setMessage(
              "Permiso de ubicación denegado."
            );

            return;
          }

          if (highAccuracy && !fallbackStarted.current) {
            fallbackStarted.current = true;

            setMessage(
              "Probando ubicación aproximada..."
            );

            startWatch(activeRequest, false);
            return;
          }

          setLoading(false);

          setMessage(
            "No se ha podido determinar tu ubicación."
          );
        },

        {
          enableHighAccuracy: highAccuracy,
          timeout: highAccuracy ? 20000 : 45000,
          maximumAge: highAccuracy ? 0 : 15000
        }
      );
  }

  function locate() {
    if (tracking) {
      stopTracking();
      return;
    }

    if (!window.isSecureContext) {
      setMessage(
        "La geolocalización necesita HTTPS o localhost."
      );
      return;
    }

    if (!navigator.geolocation) {
      setMessage(
        "Tu navegador no admite geolocalización."
      );
      return;
    }

    const activeRequest = requestId.current + 1;
    requestId.current = activeRequest;

    fallbackStarted.current = false;

    setTracking(true);
    setLoading(true);

    setMessage("Solicitando ubicación GPS...");

    navigator.geolocation.getCurrentPosition(
      (result) => {
        savePosition(result, activeRequest);
        startWatch(activeRequest, true);
      },

      (error) => {
        if (activeRequest !== requestId.current) return;

        if (error.code === 1) {
          stopTracking(false);
          setMessage("Permiso de ubicación denegado.");
          return;
        }

        fallbackStarted.current = true;
        startWatch(activeRequest, false);
      },

      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0
      }
    );
  }

  useEffect(() => {
    return () => {
      requestId.current += 1;
      clearWatch();
    };
  }, []);

  return (
    <main className="section page">
      <small className="eyebrow">
        ORIENTACIÓN Y RECORRIDOS
      </small>

      <h1>Mapa interactivo</h1>

      <p className="lead">
        Activa la ubicación para mostrar tu posición
        en tiempo real.
      </p>

      <div className="map-controls">
        <button
          className="button"
          type="button"
          onClick={locate}
          aria-pressed={tracking}
        >
          {loading
            ? "Buscando ubicación..."
            : tracking
              ? "Detener seguimiento GPS"
              : "⌖ Activar mi ubicación"}
        </button>
      </div>

      <div
        className="status"
        role="status"
        aria-live="polite"
      >
        <p>{message}</p>

        {position && (
          <>
            <p>
              Coordenadas: {position[0].toFixed(6)},{" "}
              {position[1].toFixed(6)}
            </p>

            <p>
              Distancia al Parque Tecnológico:{" "}
              {distance?.toFixed(2)} km en línea recta.
            </p>
          </>
        )}

        {accuracy !== null && (
          <p>
            Precisión: {Math.round(accuracy)} metros.
          </p>
        )}

        {lastUpdate && (
          <p>Última actualización: {lastUpdate}</p>
        )}
      </div>

      <h2>Mapa de rutas y tu posición</h2>

      <MapView
        userPosition={position}
        userAccuracy={accuracy}
      />

      {position && (
        <section className="current-location-panel">
          <h2>Tu ubicación actual</h2>

          <CurrentLocationMap
            position={position}
            accuracy={accuracy}
          />
        </section>
      )}

      <section className="textAlt">
        <h2>Información textual del mapa</h2>

        <p>
          El inicio obligatorio se encuentra en {ORIGIN_NAME},
          en {ORIGIN_ADDRESS}. Coordenadas: 28.52365, -13.89290.
        </p>

        <h3>Rutas y puntos destacados</h3>

        <ol>
          {trails.map((trail) => (
            <li key={trail.id}>
              <strong>{trail.name}</strong>

              <p>
                Track GPS: {trail.trackDistance.toFixed(2)} km.
                Desnivel: no disponible.
                Dificultad provisional: {trail.difficulty}.
              </p>

              <ul>
                {trail.pointsOfInterest.map((point) => (
                  <li key={point.id}>
                    {point.name}: {point.description}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <p className="warning" role="note">
        Las conexiones rectas al Parque Tecnológico son provisionales
        y no deben utilizarse como caminos de navegación.
      </p>
    </main>
  );
}