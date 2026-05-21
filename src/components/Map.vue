<template>
  <div id="map" class="map"></div>
</template>

<script setup>
import { onMounted } from "vue";
import L from "leaflet";
import "leaflet.markercluster";

import { getOrti } from "../services/ortiApi";
import { useOrtoState } from "../state/ortoState";

const { setOrto } = useOrtoState();

onMounted(async () => {
  const orti = await getOrti();

  console.log("📦 ORTI CARICATI:", orti);

  let activeMarker = null;

  const baseView = {
    center: [45.4642, 9.19],
    zoom: 12,
  };

  const map = L.map("map").setView(baseView.center, baseView.zoom);

  L.tileLayer(
    "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
    { attribution: "" },
  ).addTo(map);

  // =========================
  // CLUSTER GROUP (NUOVO)
  // =========================
  const clusterGroup = L.markerClusterGroup({
    showCoverageOnHover: false,
    maxClusterRadius: 40,
  });

  map.addLayer(clusterGroup);

  // =========================
  // RESET MAP
  // =========================
  function resetMap() {
    setOrto(null);

    map.flyTo(baseView.center, baseView.zoom, {
      duration: 0.8,
    });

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

  // =========================
  // MARKERS
  // =========================
  orti.forEach((orto, i) => {
    console.log(`📍 ORTO ${i}:`, orto);

    let lat, lng;

    // GeoJSON style [lng, lat]
    if (Array.isArray(orto.lng) && orto.lng.length === 2) {
      lng = orto.lng[0];
      lat = orto.lng[1];
    }

    // fallback alternative
    else if (Array.isArray(orto.coordinates)) {
      lng = orto.coordinates[0];
      lat = orto.coordinates[1];
    }

    // standard fields
    else {
      lat = Number(orto.lat);
      lng = Number(orto.lng);
    }

    if (!lat || !lng || Number.isNaN(lat) || Number.isNaN(lng)) {
      console.warn("❌ coordinate invalide:", orto);
      return;
    }

    console.log("📌 coords:", lat, lng);

    const marker = L.circleMarker([lat, lng], {
      radius: 8,
      color: "#7cf7c2",
      weight: 3,
      fillColor: "#7cf7c2",
      fillOpacity: 0.95,
    });

    // 🔴 NON usare map.addLayer(marker)
    clusterGroup.addLayer(marker);

    marker.on("click", () => {
      console.log("🖱 click orto:", orto.nome);

      setOrto(orto);

      map.flyTo([lat, lng], 15, {
        duration: 0.8,
      });

      // reset stile tutti i marker nel cluster
      clusterGroup.eachLayer((m) => {
        m.setStyle({
          radius: 6,
          color: "#7cf7c2",
          weight: 2,
          fillColor: "#7cf7c2",
          fillOpacity: 0.3,
        });
      });

      // highlight selezionato
      marker.setStyle({
        radius: 10,
        color: "#7cf7c2",
        weight: 3,
        fillColor: "#7cf7c2",
        fillOpacity: 1,
      });

      activeMarker = marker;
    });

    // hover UX
    marker.on("mouseover", () => {
      if (marker !== activeMarker) {
        marker.setStyle({
          radius: 9,
          fillOpacity: 1,
          weight: 4,
        });
      }
    });

    marker.on("mouseout", () => {
      if (marker !== activeMarker) {
        marker.setStyle({
          radius: 8,
          fillOpacity: 0.85,
          weight: 3,
        });
      }
    });
  });

  // expose reset
  window.__resetMap = resetMap;
});
</script>

<style scoped>
.map {
  width: 100%;
  height: 100vh;
}
</style>
