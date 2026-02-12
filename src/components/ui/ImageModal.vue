<script setup>
import { X } from "lucide-vue-next";

defineProps({
  isOpen: Boolean,
  src: String,
});

defineEmits(["close"]);
</script>

<template>
  <Transition name="fade">
    <div
      v-if="isOpen"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
      @click.self="$emit('close')"
    >
      <button
        class="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
        @click="$emit('close')"
      >
        <X class="w-8 h-8" />
      </button>

      <img
        :src="src"
        class="max-w-full max-h-full rounded-lg shadow-2xl scale-up"
        alt="Zoomed View"
      />
    </div>
  </Transition>
</template>

<style scoped>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.scale-up {
  animation: scaleUp 0.3s ease-out;
}

@keyframes scaleUp {
  from {
    transform: scale(0.9);
  }
  to {
    transform: scale(1);
  }
}
</style>
