<script setup>
import { Server, Database, Container, BrainCircuit } from "lucide-vue-next";

const skills = [
  { icon: Server, color: "text-blue-400", name: "Java/Spring" },
  { icon: BrainCircuit, color: "text-purple-400", name: "Python/FastAPI" },
  { icon: Database, color: "text-emerald-400", name: "MariaDB/Redis" },
  { icon: Container, color: "text-orange-400", name: "Docker/Jenkins" },
];
</script>

<template>
  <div class="grid grid-cols-2 gap-2 w-full max-w-sm mt-2">
    <div
      v-for="skill in skills"
      :key="skill.name"
      class="flex items-center gap-2 p-3 bg-gray-900 rounded-lg border border-gray-700"
    >
      <component :is="skill.icon" :class="['w-5 h-5', skill.color]" />
      <span class="text-xs text-gray-300 font-medium">{{ skill.name }}</span>
    </div>
  </div>
</template>
