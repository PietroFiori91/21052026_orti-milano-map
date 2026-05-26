import { createRouter, createWebHistory } from "vue-router";

import MapPage from "../pages/MapPage.vue";
import CalendarPage from "../pages/CalendarPage.vue";

const routes = [
  { path: "/", component: MapPage },
  { path: "/calendar", component: CalendarPage },
];

export default createRouter({
  history: createWebHistory(),
  routes,
});
