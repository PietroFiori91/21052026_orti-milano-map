import { ref, computed } from "vue";

const selectedMunicipio = ref(null);

export function useFiltersState() {
  const setMunicipio = (m) => {
    selectedMunicipio.value = m;
  };

  const clearFilters = () => {
    selectedMunicipio.value = null;
  };

  return {
    selectedMunicipio,
    setMunicipio,
    clearFilters,
  };
}
