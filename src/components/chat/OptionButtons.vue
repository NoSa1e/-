<script setup>
defineProps({
  choices: {
    type: Array,
    default: () => [],
  },
});

defineEmits(["select"]);
</script>

<template>
  <div class="flex flex-wrap gap-2 justify-end mt-2 animate-fade-in-up">
    <button
      v-for="choice in choices"
      :key="choice.action"
      @click="$emit('select', choice.action)"
      class="px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 bg-gray-800 border border-gray-700 text-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-500 hover:shadow-lg hover:shadow-blue-500/20 active:scale-95"
    >
      {{ choice.label }}
    </button>
  </div>
</template>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.4s ease-out forwards;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
