<template>
  <div id="map" class="map"></div>
</template>

<script setup>
import { onMounted, watch } from "vue";
import L from "leaflet";
import "leaflet.markercluster";

import { getOrti } from "../services/ortiApi";
import { useOrtoState } from "../state/ortoState";
import { useFiltersState } from "../state/filtersState";

const { setOrto } = useOrtoState();
const { selectedMunicipio } = useFiltersState();

let map;
let clusterGroup;
let activeMarker = null;

let allOrti = []; // ✅ cache unica

const baseView = {
  center: [45.4642, 9.19],
  zoom: 12,
};

// =========================
// INIT MAP
// =========================
onMounted(async () => {
  allOrti = await getOrti();

  map = L.map("map", {
    zoomControl: false, // 👈 QUESTO
  }).setView(baseView.center, baseView.zoom);

  L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    { attribution: "" },
  ).addTo(map);

  clusterGroup = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 40,
  });

  map.addLayer(clusterGroup);

  renderMarkers();

  window.__resetMap = resetMap;
});

// =========================
// WATCH FILTER
// =========================
watch(selectedMunicipio, () => {
  renderMarkers();
});

// =========================
// RENDER MARKERS
// =========================
function renderMarkers() {
  if (!clusterGroup) return;

  clusterGroup.clearLayers();
  activeMarker = null;

  const filtered = filterOrti(allOrti);

  filtered.forEach((orto) => {
    const coords = extractCoords(orto);
    if (!coords) return;

    const { lat, lng } = coords;

    const marker = L.circleMarker([lat, lng], {
      radius: 8,
      color: "#7cf7c2",
      weight: 3,
      fillColor: "#7cf7c2",
      fillOpacity: 0.9,
    });

    marker.on("click", () => onMarkerClick(marker, orto, lat, lng));
    marker.on("mouseover", () => onHover(marker));
    marker.on("mouseout", () => onOut(marker));

    clusterGroup.addLayer(marker);
  });
}

// =========================
// FILTER LOGIC
// =========================
function filterOrti(orti) {
  if (!selectedMunicipio.value) return orti;

  return orti.filter(
    (o) => Number(o.municipio) === Number(selectedMunicipio.value),
  );
}

// =========================
// COORDINATES SAFE PARSER
// =========================
function extractCoords(orto) {
  let lat, lng;

  if (Array.isArray(orto.lng) && orto.lng.length === 2) {
    lng = orto.lng[0];
    lat = orto.lng[1];
  } else if (Array.isArray(orto.coordinates)) {
    lng = orto.coordinates[0];
    lat = orto.coordinates[1];
  } else {
    lat = Number(orto.lat);
    lng = Number(orto.lng);
  }

  if (Number.isNaN(lat) || Number.isNaN(lng)) return null;

  return { lat, lng };
}

// =========================
// CLICK MARKER
// =========================
function onMarkerClick(marker, orto, lat, lng) {
  setOrto(orto);

  map.flyTo([lat, lng], 15, { duration: 0.8 });

  clusterGroup.eachLayer((m) => {
    m.setStyle({
      radius: 6,
      color: "#7cf7c2",
      weight: 2,
      fillColor: "#7cf7c2",
      fillOpacity: 0.3,
    });
  });

  marker.setStyle({
    radius: 10,
    color: "#7cf7c2",
    weight: 3,
    fillColor: "#7cf7c2",
    fillOpacity: 1,
  });

  activeMarker = marker;
}

// =========================
// HOVER
// =========================
function onHover(marker) {
  if (marker === activeMarker) return;

  marker.setStyle({
    radius: 9,
    fillOpacity: 1,
    weight: 4,
  });
}

function onOut(marker) {
  if (marker === activeMarker) return;

  marker.setStyle({
    radius: 8,
    fillOpacity: 0.85,
    weight: 3,
  });
}

// =========================
// RESET
// =========================
function resetMap() {
  setOrto(null);

  map.flyTo(baseView.center, baseView.zoom, { duration: 0.8 });

  clusterGroup.eachLayer((m) => {
    m.setStyle({
      radius: 8,
      color: "#7cf7c2",
      weight: 3,
      fillColor: "#7cf7c2",
      fillOpacity: 0.85,
    });
  });

  activeMarker = null;
}
</script>

<style scoped>
.map {
  width: 100%;
  height: 100vh;
}
</style>
