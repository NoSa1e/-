<script setup>
import { RotateCcw, Mail } from "lucide-vue-next";

defineEmits(["reset", "contact"]);
</script>

<template>
  <div class="fixed top-4 right-4 z-40 flex gap-2">
    <button
      @click="$emit('reset')"
      class="p-2.5 rounded-full bg-gray-800/80 border border-gray-700 text-gray-400 hover:text-white hover:bg-gray-700 backdrop-blur-md transition-all group"
      title="Start Over"
    >
      <RotateCcw
        class="w-5 h-5 group-hover:-rotate-180 transition-transform duration-500"
      />
    </button>

    <a
      href="mailto:jaewoo@example.com"
      class="p-2.5 rounded-full bg-gray-800/80 border border-gray-700 text-gray-400 hover:text-emerald-400 hover:bg-gray-700 backdrop-blur-md transition-all"
      title="Contact Me"
    >
      <Mail class="w-5 h-5" />
    </a>
  </div>
</template>
