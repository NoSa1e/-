<script setup>
import { computed } from "vue";
import { Bot, User } from "lucide-vue-next";
import { marked } from "marked";

const props = defineProps({
  message: {
    type: Object,
    required: true,
  },
});

const isBot = computed(() => props.message.role === "bot");
const contentHtml = computed(() => {
  if (props.message.type === "markdown") {
    return marked(props.message.content);
  }
  return props.message.content;
});

const emit = defineEmits(["image-click"]);

const handleImageClick = (e) => {
  if (e.target.tagName === "IMG") {
    emit("image-click", e.target.src);
  }
};
</script>

<template>
  <div
    class="flex w-full mb-6"
    :class="isBot ? 'justify-start' : 'justify-end'"
  >
    <div
      class="flex max-w-[85%] md:max-w-[70%] gap-3"
      :class="isBot ? 'flex-row' : 'flex-row-reverse'"
    >
      <!-- Avatar -->
      <div
        class="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center border"
        :class="
          isBot
            ? 'bg-gray-800 border-gray-700 text-emerald-400'
            : 'bg-blue-900 border-blue-800 text-blue-300'
        "
      >
        <Bot v-if="isBot" class="w-5 h-5" />
        <User v-else class="w-5 h-5" />
      </div>

      <!-- Bubble Content -->
      <div class="flex flex-col gap-2">
        <div
          class="px-5 py-3.5 rounded-2xl text-sm md:text-base leading-relaxed shadow-sm whitespace-pre-wrap"
          :class="[
            isBot
              ? 'bg-gray-800 text-gray-100 rounded-tl-none border border-gray-700'
              : 'bg-blue-600 text-white rounded-tr-none shadow-blue-900/20',
          ]"
        >
          <!-- Text/Markdown Content -->
          <div
            v-if="message.type === 'text' || message.type === 'markdown'"
            v-html="contentHtml"
            class="markdown-body"
            @click="handleImageClick"
          ></div>

          <!-- Component Slot (for custom interactive widgets) -->
          <slot
            v-else-if="message.type === 'component'"
            :name="message.componentName"
          ></slot>
        </div>

        <span
          class="text-[10px] text-gray-500 px-1"
          :class="isBot ? 'text-left' : 'text-right'"
        >
          {{
            new Date(message.timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })
          }}
        </span>
      </div>
    </div>
  </div>
</template>

<style>
.markdown-body ul {
  list-style-type: disc;
  padding-left: 1.5em;
  margin-top: 0.5em; /* Add some spacing */
}
.markdown-body strong {
  font-weight: 700;
  color: inherit;
}
.markdown-body p {
  margin-bottom: 0.5em;
}
.markdown-body p:last-child {
  margin-bottom: 0;
}
</style>
