<script setup lang="ts">
import Sidebar from "./components/sidebar.vue";
import { useTasbeehStore } from "./stores/tasbeeh.store";

const tasbeehStore = useTasbeehStore();

const handleKeydownIncrement = (e: KeyboardEvent) => {
  if (e.key === "space") {
    e.preventDefault();
    tasbeehStore.incrementCount();
  }
};
</script>

<template>
  <div
    class="h-screen pr-84 bg-background-1 relative flex text-primary items-center justify-center cursor-pointer select-none"
    @click="tasbeehStore.incrementCount()"
    @keydown="handleKeydownIncrement"
  >
    <Sidebar />
    <div class="text-center pointer-events-none">
      <h2 class="text-2xl mb-4">
        {{ tasbeehStore.currentTasbeeh?.name }}
      </h2>
      <h1 class="text-primary text-5xl hover:scale-105 transition-transform">
        {{ tasbeehStore.currentTasbeeh?.count }}
      </h1>
      <button
        @click.stop="tasbeehStore.resetCount()"
        class="mt-4 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 transition pointer-events-auto"
      >
        إعادة تعيين
      </button>
    </div>
  </div>
</template>
