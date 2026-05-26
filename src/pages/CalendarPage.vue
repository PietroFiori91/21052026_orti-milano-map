<template>
  <main class="calendar-page">
    <div class="grid">
      <!-- LEFT -->
      <section class="left">
        <p class="eyebrow">Calendario Orto</p>

        <h1>
          Coltiva seguendo
          <span>le stagioni</span>
        </h1>

        <p class="subtitle">
          Guida mensile per semina, trapianto e raccolta pensata per Milano e
          Nord Italia.
        </p>

        <!-- MONTH FILTERS -->
        <div class="months">
          <button
            v-for="(m, i) in months"
            :key="i"
            class="pill"
            :class="{ active: selectedMonth === i }"
            @click="selectMonth(i)"
          >
            {{ m }}
          </button>
        </div>
      </section>

      <!-- RIGHT -->
      <section class="right">
        <div class="card">
          <div class="card-header">
            <span class="label">Mese selezionato</span>
            <h2>{{ activeMonthName }}</h2>
          </div>

          <div class="card-content">
            <p>Contenuto stagionale in sviluppo 🌱</p>

            <ul>
              <li>Semenzaio</li>
              <li>Trapianto</li>
              <li>Raccolta</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  </main>
</template>

<script setup>
import { ref, computed } from "vue";

const months = [
  "Gennaio",
  "Febbraio",
  "Marzo",
  "Aprile",
  "Maggio",
  "Giugno",
  "Luglio",
  "Agosto",
  "Settembre",
  "Ottobre",
  "Novembre",
  "Dicembre",
];

const currentMonth = new Date().getMonth();

const selectedMonth = ref(currentMonth);

function selectMonth(index) {
  selectedMonth.value = index;
}

const activeMonthName = computed(() => months[selectedMonth.value]);
</script>

<style scoped>
.calendar-page {
  background: #0b0b0b;
  color: white;

  min-height: 100%;
  padding: 120px 24px 48px;
}

/* GRID */
.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 40px;
}

/* LEFT */
.left {
  max-width: 600px;
}

.eyebrow {
  color: #7cf7c2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  font-size: 13px;
  margin-bottom: 14px;
}

h1 {
  font-size: 44px;
  line-height: 1.05;
  margin-bottom: 20px;
}

h1 span {
  color: #7cf7c2;
}

.subtitle {
  color: #bcbcbc;
  line-height: 1.7;
  font-size: 16px;
  margin-bottom: 32px;
}

/* MONTH PILLS */
.months {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.pill {
  padding: 10px 14px;
  border-radius: 999px;

  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(255, 255, 255, 0.03);

  color: #bdbdbd;
  font-size: 13px;

  cursor: pointer;
  transition: 0.2s ease;
}

.pill:hover {
  border-color: #7cf7c2;
  color: white;
}

.pill.active {
  background: #7cf7c2;
  color: black;
  font-weight: 700;
}

/* RIGHT CARD */
.right {
  display: flex;
  justify-content: center;
}

.card {
  width: 100%;
  max-width: 420px;

  background: rgba(255, 255, 255, 0.04);
  border: 1px solid rgba(255, 255, 255, 0.08);

  border-radius: 24px;
  padding: 24px;
}

.card-header {
  margin-bottom: 20px;
}

.label {
  font-size: 12px;
  color: #7cf7c2;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

h2 {
  font-size: 28px;
  margin-top: 6px;
}

.card-content {
  color: #cfcfcf;
  line-height: 1.6;
}

/* DESKTOP */
@media (min-width: 768px) {
  .grid {
    grid-template-columns: 1fr 1fr;
    align-items: start;
  }

  h1 {
    font-size: 64px;
  }
}
</style>
