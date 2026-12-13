// Project Enceladus — v0.1 Starter Scaffold
// Initializes a token-free CesiumJS globe centered on the Los Angeles Basin
// and plots sample seismic events from data/la_sample.json.

const LA_BASIN_VIEW = {
  longitude: -118.2437,
  latitude: 33.72,
  height: 95000,
  headingDeg: 0,
  pitchDeg: -48,
};

// Initialize Cesium Viewer using open OpenStreetMap tiles (no Ion token required)
const osmProvider = new Cesium.OpenStreetMapImageryProvider({
  url: "https://tile.openstreetmap.org/",
});

const viewer = new Cesium.Viewer("cesiumContainer", {
  baseLayer: new Cesium.ImageryLayer(osmProvider),
  baseLayerPicker: false,
  geocoder: false,
  homeButton: false,
  sceneModePicker: false,
  navigationHelpButton: false,
  animation: false,
  timeline: false,
  fullscreenButton: false,
});

// Darken base imagery slightly so seismic markers and future GLSL ripples pop
const baseLayer = viewer.imageryLayers.get(0);
if (baseLayer) {
  baseLayer.brightness = 0.55;
  baseLayer.contrast = 1.15;
  baseLayer.saturation = 0.45;
}

viewer.scene.globe.enableLighting = false;
viewer.scene.skyAtmosphere.show = true;

function flyToLaBasin(duration = 0) {
  viewer.camera.flyTo({
    destination: Cesium.Cartesian3.fromDegrees(
      LA_BASIN_VIEW.longitude,
      LA_BASIN_VIEW.latitude,
      LA_BASIN_VIEW.height
    ),
    orientation: {
      heading: Cesium.Math.toRadians(LA_BASIN_VIEW.headingDeg),
      pitch: Cesium.Math.toRadians(LA_BASIN_VIEW.pitchDeg),
      roll: 0.0,
    },
    duration,
  });
}

function getMagnitudeStyle(magnitude) {
  if (magnitude >= 5.0) {
    return { color: Cesium.Color.fromCssColorString("#ef4444"), pixelSize: 18 };
  }
  if (magnitude >= 3.5) {
    return { color: Cesium.Color.fromCssColorString("#f59e0b"), pixelSize: 13 };
  }
  return { color: Cesium.Color.fromCssColorString("#38bdf8"), pixelSize: 9 };
}

function plotSeismicEvents(events) {
  events.forEach((ev) => {
    const { color, pixelSize } = getMagnitudeStyle(ev.magnitude);
    const formattedDate = new Date(ev.timestamp).toUTCString();

    viewer.entities.add({
      id: ev.id,
      name: `M${ev.magnitude.toFixed(1)} — ${ev.title}`,
      position: Cesium.Cartesian3.fromDegrees(
        ev.coordinates.lon,
        ev.coordinates.lat,
        0
      ),
      point: {
        pixelSize,
        color: color.withAlpha(0.9),
        outlineColor: Cesium.Color.WHITE.withAlpha(0.85),
        outlineWidth: 2,
        heightReference: Cesium.HeightReference.CLAMP_TO_GROUND,
      },
      description: `
        <table class="cesium-infoBox-defaultTable">
          <tbody>
            <tr><th>Event</th><td>${ev.title}</td></tr>
            <tr><th>Magnitude</th><td><strong>M ${ev.magnitude.toFixed(1)}</strong></td></tr>
            <tr><th>Depth</th><td>${ev.depthKm} km</td></tr>
            <tr><th>Coordinates</th><td>${ev.coordinates.lat.toFixed(4)}°, ${ev.coordinates.lon.toFixed(4)}°</td></tr>
            <tr><th>Basin Zone</th><td>${ev.basinZone || "Los Angeles Basin"}</td></tr>
            <tr><th>Timestamp</th><td>${formattedDate}</td></tr>
          </tbody>
        </table>
      `,
    });
  });
}

async function init() {
  flyToLaBasin(0);

  const statusEl = document.getElementById("feedStatus");
  const countEl = document.getElementById("eventCount");

  try {
    const response = await fetch("./data/la_sample.json");
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const payload = await response.json();
    const events = payload.events || [];

    plotSeismicEvents(events);
    statusEl.textContent = "LA Sample Fixture";
    countEl.textContent = `${events.length} events`;
  } catch (err) {
    console.error("Failed to load LA sample fixture:", err);
    statusEl.textContent = "Fixture Load Error";
  }
}

document.getElementById("resetCameraBtn").addEventListener("click", () => {
  flyToLaBasin(1.2);
});

init();