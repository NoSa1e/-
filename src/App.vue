<script setup>
import { ref, onMounted, nextTick, watch } from "vue";
import { useDialogue } from "./composables/useDialogue";
import ChatBubble from "./components/chat/ChatBubble.vue";
import OptionButtons from "./components/chat/OptionButtons.vue";
import TypingIndicator from "./components/chat/TypingIndicator.vue";
import ImageModal from "./components/ui/ImageModal.vue";
import PersistentNav from "./components/ui/PersistentNav.vue";

// Component Registration for Dynamic Loading
import TechStackEmbed from "./components/chat/TechStackEmbed.vue";
import MainProjectPreview from "./components/chat/MainProjectPreview.vue";

const {
  messages,
  choices,
  isTyping,
  handleChoice,
  imageModal,
  openImageModal,
  closeImageModal,
} = useDialogue();
const chatContainer = ref(null);

// Auto-scroll logic
const scrollToBottom = () => {
  nextTick(() => {
    if (chatContainer.value) {
      chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
    }
  });
};

watch(messages, () => scrollToBottom(), { deep: true });
watch(isTyping, () => scrollToBottom());

onMounted(() => {
  scrollToBottom();
});
</script>

<template>
  <div
    class="bg-gray-900 h-[100dvh] w-full flex flex-col font-inter overflow-hidden relative"
  >
    <!-- Persistent Nav -->
    <PersistentNav @reset="handleChoice('reset')" />

    <!-- Chat Area -->
    <div
      ref="chatContainer"
      class="flex-1 overflow-y-auto px-4 pt-8 pb-32 scroll-smooth"
    >
      <div class="max-w-2xl mx-auto w-full">
        <TransitionGroup name="list">
          <ChatBubble
            v-for="msg in messages"
            :key="msg.id"
            :message="msg"
            @image-click="openImageModal"
          >
            <!-- Dynamic Component Slot -->
            <template v-if="msg.type === 'component'" #[msg.componentName]>
              <TechStackEmbed v-if="msg.componentName === 'TechStackEmbed'" />
              <MainProjectPreview
                v-if="msg.componentName === 'MainProjectPreview'"
              />
            </template>
          </ChatBubble>
        </TransitionGroup>

        <Transition name="fade">
          <div v-if="isTyping" class="mb-4">
            <div class="flex items-center gap-3">
              <div
                class="w-8 h-8 rounded-full bg-gray-800 border border-gray-700 flex items-center justify-center"
              >
                <span
                  class="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"
                ></span>
              </div>
              <TypingIndicator />
            </div>
          </div>
        </Transition>
      </div>
    </div>

    <!-- Choice Area (Fixed Bottom) -->
    <div
      class="absolute bottom-0 w-full p-4 bg-gradient-to-t from-gray-900 via-gray-900 to-transparent"
    >
      <div class="max-w-2xl mx-auto">
        <OptionButtons :choices="choices" @select="handleChoice" />
      </div>
    </div>

    <!-- Image Modal -->
    <ImageModal
      :is-open="imageModal.isOpen"
      :src="imageModal.src"
      @close="closeImageModal"
    />
  </div>
</template>

<style>
.list-enter-active,
.list-leave-active {
  transition: all 0.5s ease;
}
.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateY(20px);
}
</style>
