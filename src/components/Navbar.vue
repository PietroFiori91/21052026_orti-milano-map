<template>
  <header class="navbar">
    <div class="logo">🌱 Orti Milano</div>

    <nav class="nav-links">
      <RouterLink to="/">Mappa</RouterLink>
      <RouterLink to="/calendar">Calendario</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;

  height: var(--navbar-height, 72px);

  display: flex;
  align-items: center;
  justify-content: space-between;

  padding: 0 20px;

  background: rgba(10, 10, 10, 0.75);
  backdrop-filter: blur(12px);

  border-bottom: 1px solid rgba(255, 255, 255, 0.05);

  z-index: 5000;
}

/* 🔥 LOGO */
.logo {
  color: white;
  font-weight: 800;
  white-space: nowrap;
}

/* 🔥 NAV LINKS */
.nav-links {
  display: flex;
  align-items: center;
  gap: 18px;
}

.nav-links a {
  color: #bdbdbd;
  text-decoration: none;
  font-size: 14px;
  font-weight: 600;
  transition: 0.2s ease;
}

.nav-links a:hover {
  color: white;
}

/* active route */
.router-link-active {
  color: #7cf7c2 !important;
}
</style>
