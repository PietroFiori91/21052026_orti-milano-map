import { ref } from "vue";

const selectedOrto = ref(null);

export function useOrtoState() {
  return {
    selectedOrto,
    setOrto(orto) {
      selectedOrto.value = orto;
    },
    clear() {
      selectedOrto.value = null;
    },
  };
}
