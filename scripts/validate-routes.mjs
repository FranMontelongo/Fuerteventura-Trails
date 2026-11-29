import { readFile } from "node:fs/promises";
import { join } from "node:path";

const REQUIRED_ORIGIN = [-13.8929, 28.52365];

const ROUTE_FILES = [
  "tetir.geojson",
  "rio-cabras.geojson",
  "casillas.geojson"
];

function sameCoordinate(first, second) {
  return (
    Array.isArray(first) &&
    first.length >= 2 &&
    Math.abs(first[0] - second[0]) < 0.000001 &&
    Math.abs(first[1] - second[1]) < 0.000001
  );
}

let hasError = false;

for (const filename of ROUTE_FILES) {
  const filePath = join(
    process.cwd(),
    "public",
    "routes",
    filename
  );

  try {
    const rawFile = await readFile(filePath, "utf8");
    const geojson = JSON.parse(rawFile);

    if (
      geojson.type !== "FeatureCollection" ||
      !Array.isArray(geojson.features)
    ) {
      throw new Error(
        "El archivo no es una FeatureCollection GeoJSON."
      );
    }

    const connections = geojson.features.filter(
      (feature) =>
        feature.properties?.kind === "unverified-connection"
    );

    const outboundConnection = connections[0];

    const returnConnection =
      connections[connections.length - 1];

    const originalTrack = geojson.features.find(
      (feature) =>
        feature.properties?.kind === "original-gps-track"
    );

    const firstCoordinate =
      outboundConnection?.geometry?.coordinates?.[0];

    const lastCoordinate =
      returnConnection?.geometry?.coordinates?.at(-1);

    if (connections.length < 2) {
      throw new Error(
        "Faltan los dos tramos de conexión (ida y vuelta)."
      );
    }

    if (
      !sameCoordinate(
        firstCoordinate,
        REQUIRED_ORIGIN
      )
    ) {
      throw new Error(
        "El primer tramo no empieza en el origen obligatorio."
      );
    }

    if (
      !sameCoordinate(
        lastCoordinate,
        REQUIRED_ORIGIN
      )
    ) {
      throw new Error(
        "El último tramo no regresa al origen obligatorio."
      );
    }

    if (
      connections.some(
        (feature) =>
          feature.properties.verified !== false
      )
    ) {
      throw new Error(
        "Las conexiones provisionales deben marcarse como no verificadas."
      );
    }

    if (
      originalTrack?.geometry?.type !== "LineString" ||
      !Array.isArray(
        originalTrack.geometry.coordinates
      ) ||
      originalTrack.geometry.coordinates.length < 2
    ) {
      throw new Error(
        "No se encuentra el track GPS original."
      );
    }

    console.log(
      `OK: ${filename} empieza y termina en el origen obligatorio, y conserva el track original.`
    );

  } catch (error) {
    hasError = true;

    console.error(
      `ERROR en ${filename}: ${error.message}`
    );
  }
}

if (hasError) {
  process.exitCode = 1;
} else {
  console.log(
    "Los tres GeoJSON superan la comprobación estructural del origen."
  );

  console.log(
    "Recuerda: las conexiones rectas siguen sin estar verificadas como senderos."
  );
}