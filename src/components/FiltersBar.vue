<script setup>
import { ref } from "vue";
import { useFiltersState } from "../state/filtersState";

const { selectedMunicipio } = useFiltersState();

const open = ref(false);

const municipi = [1, 2, 3, 4, 5, 6, 7, 8, 9];

function toggle() {
  open.value = !open.value;
}

function close() {
  open.value = false;
}

function setMunicipio(m) {
  selectedMunicipio.value = m;
}
</script>

<template>
  <!-- =========================
       FAB (sempre sopra mappa)
  ========================== -->
  <button class="fab" :class="{ hidden: open }" @click="toggle">Filtri</button>

  <!-- =========================
       OVERLAY
  ========================== -->
  <div v-if="open" class="overlay" @click="close"></div>

  <!-- =========================
       DRAWER MOBILE FIRST
  ========================== -->
  <div class="drawer" :class="{ open }">
    <div class="header">
      <h3>Filtri</h3>
      <button @click="close">✕</button>
    </div>

    <div class="content">
      <p class="label">Municipio</p>

      <div class="grid">
        <button
          v-for="m in municipi"
          :key="m"
          :class="{ active: selectedMunicipio === m }"
          @click="setMunicipio(m)"
        >
          {{ m }}
        </button>

        <button class="clear" @click="setMunicipio(null)">Tutti</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* =========================
   FAB (FIX Z-INDEX + STATE)
========================= */
.fab {
  position: fixed;
  bottom: 18px;
  left: 18px;

  z-index: 4000;

  background: #7cf7c2;
  color: black;

  border: none;
  padding: 12px 16px;
  border-radius: 999px;

  font-weight: 700;
  cursor: pointer;

  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);

  transition: opacity 0.2s ease;
}

/* nascondi fab quando drawer aperto (evita overlap) */
.fab.hidden {
  opacity: 0;
  pointer-events: none;
}

/* =========================
   OVERLAY
========================= */
.overlay {
  position: fixed;
  inset: 0;

  background: rgba(0, 0, 0, 0.45);

  z-index: 3500;
}

/* =========================
   DRAWER MOBILE FIRST
========================= */
.drawer {
  position: fixed;
  bottom: 0;
  left: 0;

  width: 100%;
  max-height: 70vh;

  background: rgba(10, 10, 10, 0.96);
  backdrop-filter: blur(14px);

  border-top-left-radius: 18px;
  border-top-right-radius: 18px;

  transform: translateY(100%);
  transition: transform 0.35s ease;

  z-index: 3600;

  padding: 16px;
  overflow-y: auto;
}

.drawer.open {
  transform: translateY(0);
}

/* =========================
   HEADER
========================= */
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;

  margin-bottom: 16px;
}

h3 {
  color: white;
}

/* =========================
   CONTENT
========================= */
.label {
  color: #aaa;
  font-size: 12px;
  margin-bottom: 10px;
  text-transform: uppercase;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

button {
  border: 1px solid #333;
  background: transparent;
  color: white;

  padding: 8px 12px;
  border-radius: 10px;
}

button.active {
  background: #7cf7c2;
  color: black;
  border: none;
}

.clear {
  opacity: 0.7;
}

/* =========================
   DESKTOP (SIDE SHEET)
========================= */
@media (min-width: 768px) {
  .drawer {
    width: 360px;
    max-height: 80vh;

    left: 18px;
    bottom: 18px;

    border-radius: 18px;

    transform: translateX(-120%);
  }

  .drawer.open {
    transform: translateX(0);
  }
}
</style>
