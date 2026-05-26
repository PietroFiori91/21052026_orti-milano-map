<script setup>
import { computed } from "vue";
import { useOrtoState } from "../state/ortoState";

const { selectedOrto, clear } = useOrtoState();

const close = () => {
  clear();
  window.__resetMap?.();
};

const imageUrl = computed(() => {
  return "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?q=80&w=1200&auto=format&fit=crop";
});

const superficie = computed(() => {
  const value = Number(selectedOrto.value?.superficie);

  if (Number.isNaN(value) || value <= 0) {
    return null;
  }

  return Math.round(value).toLocaleString("it-IT");
});
</script>

<template>
  <aside class="sidebar" :class="{ open: selectedOrto }">
    <div class="card" v-if="selectedOrto">
      <button class="close" @click="close">✕</button>

      <!-- IMAGE -->
      <div class="hero">
        <img :src="imageUrl" alt="Orto urbano" />
      </div>

      <!-- CONTENT -->
      <div class="content">
        <div class="badge">Municipio {{ selectedOrto.municipio }}</div>

        <h1>
          {{ selectedOrto.nome }}
        </h1>

        <div v-if="superficie" class="surface-card">
          <div class="surface-top">
            <span class="surface-dot"></span>

            <span class="surface-label"> Superficie </span>
          </div>

          <div class="surface-value">{{ superficie }} m²</div>
        </div>

        <div class="meta-grid">
          <div class="meta-item">
            <span class="meta-label">Zona</span>
            <span class="meta-value"
              >Milano Municipio {{ selectedOrto.municipio }}</span
            >
          </div>

          <div class="meta-item">
            <span class="meta-label">Tipologia</span>
            <span class="meta-value">Orto urbano</span>
          </div>

          <div class="meta-item">
            <span class="meta-label">Stato</span>
            <span class="meta-value active">Attivo</span>
          </div>
        </div>

        <div class="section">
          <p>
            Orto urbano del Comune di Milano situato nel Municipio
            {{ selectedOrto.municipio }}.
          </p>
        </div>

        <button class="action">Scopri di più</button>
      </div>
    </div>
  </aside>
</template>

<style scoped>
/* MOBILE FIRST */

.sidebar {
  position: absolute;
  inset: 0;

  height: 100%;

  z-index: 3000;

  overflow-y: auto;

  inset: 0;

  width: 100%;

  height: 100%;

  top: 0;

  background: rgba(10, 10, 10, 0.96);

  backdrop-filter: blur(18px);

  transform: translateY(100%);
  transition: transform 0.35s ease;
}

.sidebar.open {
  transform: translateY(0);
}

.card {
  min-height: 100%;
  display: flex;
  flex-direction: column;
}

.hero {
  width: 100%;
  height: 240px;

  overflow: hidden;
}

.hero img {
  width: 100%;
  height: 100%;

  object-fit: cover;
}

.content {
  padding: 24px;
}

.badge {
  display: inline-flex;

  align-items: center;

  padding: 8px 14px;

  border-radius: 999px;

  background: rgba(124, 247, 194, 0.14);

  color: #7cf7c2;

  font-size: 13px;
  font-weight: 600;

  margin-bottom: 18px;
}

h1 {
  color: white;

  font-size: 34px;
  line-height: 1.05;
  font-weight: 800;

  margin-bottom: 20px;
}

.surface {
  display: flex;
  flex-direction: column;

  gap: 4px;

  margin-bottom: 28px;
}

.surface-card {
  position: relative;

  padding: 20px;

  border-radius: 24px;

  background: linear-gradient(
    180deg,
    rgba(124, 247, 194, 0.12),
    rgba(124, 247, 194, 0.04)
  );

  border: 1px solid rgba(124, 247, 194, 0.16);

  margin-bottom: 32px;

  overflow: hidden;
}

.surface-card::before {
  content: "";

  position: absolute;

  top: -40px;
  right: -40px;

  width: 120px;
  height: 120px;

  border-radius: 50%;

  background: rgba(124, 247, 194, 0.08);

  filter: blur(20px);
}

.surface-top {
  display: flex;
  align-items: center;

  gap: 10px;

  margin-bottom: 12px;
}

.surface-dot {
  width: 10px;
  height: 10px;

  border-radius: 50%;

  background: #7cf7c2;
}

.surface-label {
  color: rgba(255, 255, 255, 0.6);

  font-size: 12px;
  font-weight: 600;

  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.surface-value {
  position: relative;

  color: #7cf7c2;

  font-size: 34px;
  line-height: 1;

  font-weight: 800;
}

.meta-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;

  margin-bottom: 32px;
}

.meta-item {
  padding: 14px 16px;

  border-radius: 16px;

  background: rgba(255, 255, 255, 0.03);

  border: 1px solid rgba(255, 255, 255, 0.06);
}

.meta-label {
  display: block;

  font-size: 12px;

  color: rgba(255, 255, 255, 0.5);

  text-transform: uppercase;
  letter-spacing: 0.08em;

  margin-bottom: 6px;
}

.meta-value {
  font-size: 16px;
  color: #eaeaea;
  font-weight: 600;
}

.meta-value.active {
  color: #7cf7c2;
}

.section {
  margin-bottom: 32px;
}

.section p {
  color: #cfcfcf;

  font-size: 15px;
  line-height: 1.7;
}

.action {
  width: 100%;
  height: 56px;

  border: none;
  border-radius: 18px;

  background: #7cf7c2;

  color: black;

  font-size: 15px;
  font-weight: 700;

  cursor: pointer;

  transition: 0.2s ease;
}

.action:hover {
  transform: translateY(-2px);
}

.close {
  position: absolute;

  top: 16px;
  right: 16px;

  width: 42px;
  height: 42px;

  border: none;
  border-radius: 50%;

  background: rgba(0, 0, 0, 0.45);

  color: white;

  font-size: 18px;

  cursor: pointer;

  z-index: 20;
}

/* DESKTOP */

@media (min-width: 768px) {
  .sidebar {
    position: absolute;
    right: 0;
    left: auto;
    width: 520px;
    height: 100%;

    transform: translateX(100%);
  }

  .sidebar.open {
    transform: translateX(0);
  }

  .hero {
    height: 300px;
  }

  .content {
    padding: 32px;
  }

  h1 {
    font-size: 42px;
  }

  .surface {
    font-size: 28px;
  }
}
</style>
