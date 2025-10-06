<script setup lang="ts">
import { useTasbeehStore } from "../stores/tasbeeh.store";

const tasbeehStore = useTasbeehStore();
</script>

<template>
  <div
    class="w-64 h-[calc(100vh-24rem)] fixed top-1/2 -translate-y-1/2 start-20 bg-background-2 rounded-2xl p-4"
    @click.stop
  >
    <h2 class="text-2xl font-bold mb-4 text-center text-primary">الأذكار</h2>
    <div class="flex flex-col gap-4">
      <div v-for="(tasbeeh, idx) in tasbeehStore.tasbeehs" :key="tasbeeh.id">
        <button
          class="w-full py-2 px-4 rounded-lg transition"
          :class="
            tasbeehStore.currentTasbeehIndex === idx
              ? 'bg-primary text-white'
              : 'bg-gray-200 text-gray-800 hover:bg-gray-300'
          "
          @click="tasbeehStore.setCurrentTasbeehIndex(idx)"
        >
          {{ tasbeeh.name }} - {{ tasbeeh.count }}
        </button>
      </div>
    </div>
  </div>
</template>
