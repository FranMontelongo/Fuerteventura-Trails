# Fuerteventura Trails

Aplicación web interactiva para explorar rutas de senderismo y paseo en la isla de Fuerteventura.

## 1. Descripción del proyecto

Fuerteventura Trails es una aplicación web desarrollada como proyecto educativo. Permite consultar diferentes rutas de senderismo, visualizar sus trazados sobre un mapa interactivo y utilizar la geolocalización del navegador para conocer la posición del usuario.

Todas las rutas tienen como punto de origen oficial el Parque Tecnológico de Fuerteventura.

## 2. Objetivos

- Mostrar rutas de senderismo de Fuerteventura.
- Consultar información sobre cada recorrido.
- Visualizar trazados GPS mediante GeoJSON.
- Mostrar puntos de interés (POI).
- Permitir la geolocalización del usuario.
- Calcular la distancia en línea recta hasta el inicio de cada ruta.
- Adaptar la aplicación a dispositivos móviles y ordenadores.
- Aplicar criterios de accesibilidad web.

## 3. Tecnologías utilizadas

- HTML5: estructura de las páginas.
- CSS3: estilos y diseño responsive.
- JavaScript y TypeScript: lógica de la aplicación.
- React: desarrollo de componentes e interfaz.
- Vite: entorno de desarrollo y construcción.
- React Router: navegación entre páginas.
- React Leaflet y Leaflet: mapas interactivos.
- GeoJSON: almacenamiento y representación de los trazados GPS.
- OpenStreetMap: cartografía callejera.
- Esri World Imagery: cartografía satélite.
- Geolocation API: obtención de la posición del usuario.
- Git y GitHub: control de versiones.
- Vercel: alojamiento y despliegue de la aplicación.
- Zenodo: archivo y publicación de la versión del proyecto.

## 4. Rutas disponibles

La aplicación incorpora tres recorridos:

1. Parque Tecnológico – Los Estancos – Tetir.
2. Parque Tecnológico – Barranco de Río Cabras – Puerto del Rosario.
3. Parque Tecnológico – Casillas del Ángel.

Punto de origen oficial:

- Latitud: 28.52365
- Longitud: -13.89290
- Lugar: Parque Tecnológico de Fuerteventura.

Las conexiones provisionales entre el punto de origen y los tracks GPS deben validarse antes de considerarse caminos transitables.

## 5. Funcionalidades

### Página de inicio

Presentación del proyecto y acceso a las rutas disponibles.

### Listado de rutas

Permite consultar y filtrar recorridos por nombre, dificultad y distancia.

### Detalle de cada ruta

Muestra información del recorrido, fotografía, puntos de interés y mapa.

### Mapa interactivo

Incluye:

- Vista callejera.
- Vista satélite.
- Trazados GeoJSON.
- Marcadores de inicio.
- Puntos de interés.
- Posición del usuario.

### Geolocalización

Utiliza `navigator.geolocation` para:

- Solicitar permiso al usuario.
- Obtener sus coordenadas.
- Actualizar la posición mediante seguimiento GPS.
- Mostrar la precisión aproximada.
- Calcular la distancia en línea recta al inicio del track GPS.

La geolocalización requiere HTTPS o localhost y depende de los permisos y servicios de ubicación del dispositivo.

## 6. Estructura del proyecto

La estructura principal del proyecto es:

```text
Fuerteventura-Trails/
│
├── public/
│   └── routes/
│       ├── tetir.geojson
│       ├── rio-cabras.geojson
│       └── casillas.geojson
│
├── scripts/
│
├── src/
│   ├── components/
│   │   ├── MapView.tsx
│   │   └── CurrentLocationMap.tsx
│   │
│   ├── data/
│   │   └── trails.ts
│   │
│   ├── pages/
│   │
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
│
├── index.html
├── package.json
├── README.md
├── LICENSE
└── LICENSE-CONTENT.md
```

Nota: este árbol representa la estructura principal del proyecto. Puede haber otros archivos y carpetas adicionales.

## 7. Instalación y ejecución

### Requisitos

- Node.js.
- npm.
- Git.

### Clonar el repositorio

```bash
git clone https://github.com/FranMontelongo/Fuerteventura-Trails.git
```

### Entrar en la carpeta

```bash
cd Fuerteventura-Trails
```

### Instalar dependencias

```bash
npm install
```

### Iniciar el servidor de desarrollo

```bash
npm run dev
```

Abrir la dirección local indicada por Vite, normalmente:

```text
http://localhost:5173
```

## 8. Construcción del proyecto

Para generar la versión de producción:

```bash
npm run build
```

Para comprobar la versión generada:

```bash
npm run preview
```

Los archivos optimizados se generan en la carpeta `dist`.

## 9. Accesibilidad

El proyecto contempla:

- HTML semántico.
- Textos alternativos en imágenes.
- Etiquetas ARIA en elementos interactivos.
- Mensajes de estado para la geolocalización.
- Navegación mediante teclado.
- Indicadores de foco.
- Alternativa textual a la información del mapa.

El cumplimiento WCAG AA debe verificarse mediante auditorías automáticas y pruebas manuales.

## 10. Licencias y atribuciones

Las licencias de los recursos del proyecto se diferencian según su procedencia.

### Contenidos originales

Los textos, descripciones y documentación originales creados para este proyecto se publican bajo la licencia:

**Creative Commons Atribución-NoComercial-CompartirIgual 4.0 Internacional (CC BY-NC-SA 4.0).**

https://creativecommons.org/licenses/by-nc-sa/4.0/deed.es

Esta licencia permite compartir y adaptar los contenidos siempre que se reconozca la autoría, no se utilicen con fines comerciales y las obras derivadas mantengan la misma licencia.

### Código fuente

El código fuente del proyecto se distribuye bajo la licencia MIT, según las condiciones recogidas en el archivo `LICENSE`.

### Fotografías

Las fotografías utilizadas proceden de fuentes externas y mantienen sus propias licencias:

- **Tetir – Iglesia de Santo Domingo de Guzmán:** fotografía de Frank Vincentz, publicada en Wikimedia Commons bajo licencia CC BY-SA 3.0.  
  https://commons.wikimedia.org/wiki/File:Puerto_del_Rosario_Tetir_-_Plaza_Juan_Rodriguez_-_Iglesia_Santo_Domingo_de_Guzm%C3%A1n_01_ies.jpg

- **Casillas del Ángel – Iglesia de Santa Ana:** fotografía de Frank Vincentz, publicada en Wikimedia Commons bajo licencia CC BY-SA 3.0.  
  https://commons.wikimedia.org/wiki/File:Puerto_del_Rosario_Casillas_del_%C3%81ngel_-_Lugar_Casillas_del_%C3%81ngel_-_Iglesia_de_Santa_Ana_01_ies.jpg

- **Barranco de Río Cabras:** fotografía alojada en un servidor externo (`s0.wklcdn.com`). Su autoría y licencia de uso no han podido verificarse. No se atribuye una licencia propia a esta fotografía.

### Cartografía

- OpenStreetMap contributors.
- Esri World Imagery.

Los recursos externos conservan sus respectivas condiciones de uso y atribuciones. Las licencias de los contenidos originales y del código no sustituyen las licencias de terceros.

## 11. Autoría

- **Autor:** Fran Montelongo.
- **Tipo de proyecto:** Educativo e individual.
- **Centro educativo:** CIFP Majada Marcial.
- **Curso académico:** 2026-2027.

## 12. Despliegue

La aplicación está publicada mediante Vercel y puede consultarse desde cualquier dispositivo con conexión a Internet.

- **URL de producción:** https://fuerteventura-trails-3byb-m4ytyzsyz-fran-fb0a.vercel.app
- **Plataforma:** Vercel.
- **Protocolo:** HTTPS.

La conexión HTTPS permite utilizar la Geolocation API siempre que el usuario conceda los permisos necesarios.

## 13. Publicación y DOI

El código fuente del proyecto está alojado en GitHub y la versión `v1.0.0` ha sido publicada y archivada en Zenodo.

- **Repositorio GitHub:** https://github.com/FranMontelongo/Fuerteventura-Trails
- **Versión publicada:** `v1.0.0`
- **DOI:** https://doi.org/10.5281/zenodo.24660780
- **Registro en Zenodo:** https://zenodo.org/records/24660780

El DOI permite identificar y citar la versión archivada del proyecto.

## 14. Mejoras futuras

- Validación de los trazados sobre caminos reales.
- Incorporación de información altimétrica.
- Cálculo de desnivel acumulado.
- Mejoras de accesibilidad.
- Optimización para dispositivos móviles.
- Incorporación de más rutas de senderismo.

---

Proyecto educativo Fuerteventura Trails.  
Centro educativo: CIFP Majada Marcial.  
Curso académico 2026-2027.