import { defineStore } from "pinia";
import { ref, computed } from "vue";

export interface Tasbeeh {
  id: number;
  name: string;
  count: number;
}

const DEFAULT_TASBEEHS: Tasbeeh[] = [
  { id: 1, name: "سبحان الله", count: 0 },
  { id: 2, name: "الحمد لله", count: 0 },
  { id: 3, name: "الله أكبر", count: 0 },
];

export const useTasbeehStore = defineStore(
  "tasbeeh",
  () => {
    const tasbeehs = ref<Tasbeeh[]>([...DEFAULT_TASBEEHS]);
    const currentTasbeehIndex = ref(0);

    const currentTasbeeh = computed(
      () => tasbeehs.value[currentTasbeehIndex.value]
    );

    const incrementCount = () => {
      if (currentTasbeeh.value) {
        currentTasbeeh.value.count++;
      }
    };

    const resetCount = () => {
      if (currentTasbeeh.value) {
        currentTasbeeh.value.count = 0;
      }
    };

    const setCurrentTasbeehIndex = (index: number) => {
      if (index >= 0 && index < tasbeehs.value.length) {
        currentTasbeehIndex.value = index;
      }
    };

    return {
      tasbeehs,
      currentTasbeehIndex,
      incrementCount,
      resetCount,
      setCurrentTasbeehIndex,
      currentTasbeeh,
    };
  },
  {
    persist: true,
  }
);
