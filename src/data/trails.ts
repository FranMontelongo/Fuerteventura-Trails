
/**
 * Datos de las rutas de Fuerteventura Trails.
 *
 * IMPORTANTE:
 * - ORIGIN es el punto de inicio obligatorio.
 * - Los GeoJSON conservan los tracks originales.
 * - Las conexiones rectas al origen NO son senderos verificados.
 */

export type Coordinate = [number, number];

export interface PointOfInterest {
  id: string;
  name: string;
  description: string;
  position: Coordinate;
  source: string;
}

export interface Trail {
  id: string;
  name: string;
  area: string;
  difficulty: "Fácil" | "Media" | "Difícil";
  trackDistance: number;
  elevation: number | null;
  duration: string | null;
  image: string;
  imageAlt: string;
  description: string;
  highlights: string[];
  geojson: string;
  gpsStart: Coordinate;
  gpsEnd: Coordinate;
  connectionDistanceKm: number;
  pointsOfInterest: PointOfInterest[];
}

export const ORIGIN: Coordinate = [
  28.52365,
  -13.8929
];

export const ORIGIN_NAME =
  "Parque Tecnológico de Fuerteventura";

export const ORIGIN_ADDRESS =
  "Antiguo Aeropuerto de Los Estancos, s/n, 35612 Puerto del Rosario, Fuerteventura";

/**
 * Calcula la distancia en línea recta entre dos coordenadas.
 * Utiliza la fórmula de Haversine.
 */
export function distanceBetweenKm(
  first: Coordinate,
  second: Coordinate
): number {
  const toRadians = (degrees: number) =>
    (degrees * Math.PI) / 180;

  const earthRadiusKm = 6371;

  const latitudeDifference = toRadians(
    second[0] - first[0]
  );

  const longitudeDifference = toRadians(
    second[1] - first[1]
  );

  const firstLatitude = toRadians(first[0]);
  const secondLatitude = toRadians(second[0]);

  const value =
    Math.sin(latitudeDifference / 2) ** 2 +
    Math.cos(firstLatitude) *
      Math.cos(secondLatitude) *
      Math.sin(longitudeDifference / 2) ** 2;

  const safeValue = Math.min(
    1,
    Math.max(0, value)
  );

  return (
    2 *
    earthRadiusKm *
    Math.atan2(
      Math.sqrt(safeValue),
      Math.sqrt(1 - safeValue)
    )
  );
}

export const trails: Trail[] = [
  {
    id: "tetir",

    name:
      "Parque Tecnológico – Los Estancos – Tetir – La Asomada",

    area: "Tetir",

    difficulty: "Media",

    trackDistance: 11.85,

    elevation: null,

    duration: null,

    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Puerto_del_Rosario_Tetir_-_Plaza_Juan_Rodriguez_-_Iglesia_Santo_Domingo_de_Guzm%C3%A1n_01_ies.jpg",

    imageAlt:
      "Iglesia de Santo Domingo de Guzmán en Tetir",

    description:
      "El track GPS aportado al proyecto recorre el entorno de Los Estancos, Tetir y La Asomada. El inicio del track está muy cerca del Parque Tecnológico, pero se ha añadido una conexión recta que todavía debe comprobarse sobre el terreno.",

    highlights: [
      "Parque Tecnológico de Fuerteventura",
      "Los Estancos",
      "Iglesia de Santo Domingo de Guzmán (Tetir)",
      "La Asomada"
    ],

    geojson: "/routes/tetir.geojson",

    gpsStart: [
      28.524204,
      -13.894526
    ],

    gpsEnd: [
      28.524364,
      -13.894503
    ],

    connectionDistanceKm: 0.35,

    pointsOfInterest: [
      {
        id: "los-estancos",

        name: "Los Estancos",

        description:
          "Localidad próxima al recorrido. La posición del marcador identifica el núcleo, no un acceso peatonal concreto.",

        position: [
          28.52729,
          -13.91196
        ],

        source:
          "OpenStreetMap a través de Mapcarta"
      },
      {
        id: "iglesia-tetir",

        name:
          "Iglesia de Santo Domingo de Guzmán",

        description:
          "Monumento situado en el pueblo de Tetir, frente a la plaza de D. Juan Rodríguez.",

        position: [
          28.531875,
          -13.936238
        ],

        source:
          "Patrimonio Cultural de Fuerteventura y estudio geográfico publicado"
      },
      {
        id: "la-asomada",

        name: "La Asomada",

        description:
          "Núcleo de La Asomada. El trazado peatonal de acceso al punto debe verificarse.",

        position: [
          28.513017,
          -13.909287
        ],

        source:
          "Estudio geográfico publicado sobre iglesias históricas de Fuerteventura"
      }
    ]
  },

  {
    id: "rio-cabras",

    name:
      "Parque Tecnológico – Barranco de Río Cabras – Puerto del Rosario",

    area: "Río Cabras",

    difficulty: "Fácil",

    trackDistance: 11.23,

    elevation: null,

    duration: null,

    image:
      "https://s0.wklcdn.com/image_131/3933710/68098902/44882457Master.jpg",

    imageAlt:
      "Paisaje del Barranco de Río Cabras",

    description:
      "El track GPS aportado al proyecto tiene 11,23 km y corresponde al entorno de Río Cabras. Su punto inicial está a varios kilómetros del Parque Tecnológico; por eso el mapa diferencia el track original de la conexión recta provisional.",

    highlights: [
      "Parque Tecnológico de Fuerteventura",
      "Barranco de Río Cabras",
      "Puerto del Rosario"
    ],

    geojson: "/routes/rio-cabras.geojson",

    gpsStart: [
      28.457093,
      -13.873275
    ],

    gpsEnd: [
      28.457839,
      -13.873096
    ],

    connectionDistanceKm: 15.21,

    pointsOfInterest: [
      {
        id: "rio-cabras-track",

        name:
          "Punto del trazado GPS en Río Cabras",

        description:
          "Marcador situado sobre el track aportado. El acceso desde el Parque Tecnológico todavía no está trazado por caminos verificados.",

        position: [
          28.465217,
          -13.875296
        ],

        source:
          "Coordenadas del GeoJSON aportado al proyecto"
      },
      {
        id: "desembocadura-rio-cabras",

        name:
          "Desembocadura del Barranco de Río Cabras",

        description:
          "Punto geográfico de referencia de la desembocadura; no se afirma que el track aportado llegue hasta este punto.",

        position: [
          28.46735,
          -13.8603
        ],

        source:
          "Base de datos de Paleobiodiversidad de la Macaronesia"
      }
    ]
  },

  {
    id: "casillas",

    name:
      "Parque Tecnológico – Casillas del Ángel",

    area: "Casillas del Ángel",

    difficulty: "Media",

    trackDistance: 13.05,

    elevation: null,

    duration: null,

    image:
      "https://commons.wikimedia.org/wiki/Special:FilePath/Puerto_del_Rosario_Casillas_del_%C3%81ngel_-_Lugar_Casillas_del_%C3%81ngel_-_Iglesia_de_Santa_Ana_01_ies.jpg?width=1200",

    imageAlt:
      "Iglesia de Santa Ana en Casillas del Ángel",

    description:
      "El track GPS aportado al proyecto es un recorrido circular de 13,05 km por el entorno de Casillas del Ángel. Comienza lejos del Parque Tecnológico, por lo que la conexión recta que aparece en el mapa es provisional y no debe utilizarse para navegar.",

    highlights: [
      "Parque Tecnológico de Fuerteventura",
      "Casillas del Ángel",
      "Iglesia de Santa Ana"
    ],

    geojson: "/routes/casillas.geojson",

    gpsStart: [
      28.491968,
      -13.965745
    ],

    gpsEnd: [
      28.491658,
      -13.965307
    ],

    connectionDistanceKm: 15.86,

    pointsOfInterest: [
      {
        id: "iglesia-santa-ana",

        name: "Iglesia de Santa Ana",

        description:
          "Monumento histórico-artístico situado en Casillas del Ángel.",

        position: [
          28.491843,
          -13.965658
        ],

        source:
          "Cabildo de Fuerteventura y estudio geográfico publicado"
      }
    ]
  }
];
