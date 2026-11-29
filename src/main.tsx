
import React from "react";
import ReactDOM from "react-dom/client";

import { BrowserRouter } from "react-router-dom";

import App from "./App";

// Estilos de Leaflet
import "leaflet/dist/leaflet.css";

// Estilos generales
import "./styles.css";

// Crear raíz de React
const root = ReactDOM.createRoot(
  document.getElementById("root")!
);

// Renderizar aplicación
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
