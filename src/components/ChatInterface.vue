<script setup>
import { ref, onMounted } from "vue";
import {
  Send,
  MessageSquare,
  FileText,
  ServerCrash,
  RefreshCw,
} from "lucide-vue-next";

const messages = ref([
  {
    id: 1,
    role: "assistant",
    text: "안녕하세요! 백엔드 개발자 정재우의 포트폴리오에 대해 무엇이든 물어보세요. (RAG: project_freebridge.md 참조 중)",
  },
]);
const input = ref("");
const isServerOnline = ref(true); // Toggle to demonstrate fallback UI
const isLoading = ref(false);

const sendMessage = async () => {
  if (!input.value.trim() || isLoading.value) return;

  const userMsg = input.value;
  messages.value.push({ id: Date.now(), role: "user", text: userMsg });
  input.value = "";
  isLoading.value = true;

  // Simulate Network Delay and RAG Processing
  setTimeout(() => {
    if (!isServerOnline.value) {
      messages.value.push({
        id: Date.now() + 1,
        role: "system",
        text: "⚠️ RAG 서버 응답 없음. 현재 서버 점검 중입니다. 대신 이메일(jaewoo@example.com)로 연락 주세요.",
      });
    } else {
      messages.value.push({
        id: Date.now() + 1,
        role: "assistant",
        text: `"${userMsg}"에 대한 답변입니다. (참조 문서: project_freebridge.md) \n\n 프리브리지 프로젝트는 MariaDB와 ChromaDB를 하이브리드로 사용하여...`,
      });
    }
    isLoading.value = false;
  }, 1500);
};

const toggleServerStatus = () => {
  isServerOnline.value = !isServerOnline.value;
};
</script>

<template>
  <section class="py-12 bg-gray-900 px-4 border-t border-gray-800">
    <div class="max-w-4xl mx-auto">
      <div class="flex items-center justify-between mb-6">
        <h2 class="text-2xl font-bold text-white flex items-center gap-2">
          <MessageSquare class="text-blue-400" />
          Ask Me Anything
        </h2>

        <!-- Status Indicators -->
        <div class="flex items-center gap-3 text-xs md:text-sm">
          <div
            class="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gray-800 border border-gray-700"
          >
            <FileText class="w-4 h-4 text-emerald-400" />
            <span class="text-gray-400">Knowledge Base:</span>
            <span class="text-emerald-400 font-mono"
              >project_freebridge.md</span
            >
          </div>

          <button
            @click="toggleServerStatus"
            class="flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-colors"
            :class="
              isServerOnline
                ? 'bg-blue-500/10 border-blue-500/30 text-blue-400 hover:bg-red-500/10 hover:text-red-400 hover:border-red-500/30'
                : 'bg-red-500/10 border-red-500/30 text-red-400 hover:bg-blue-500/10 hover:text-blue-400 hover:border-blue-500/30'
            "
            title="Click to toggle server status simulation"
          >
            <div
              class="w-2 h-2 rounded-full"
              :class="
                isServerOnline ? 'bg-blue-400 animate-pulse' : 'bg-red-400'
              "
            ></div>
            {{ isServerOnline ? "RAG Server Online" : "Server Offline" }}
          </button>
        </div>
      </div>

      <!-- Chat Container -->
      <div
        class="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden shadow-2xl"
      >
        <!-- Messages Area -->
        <div class="h-[400px] overflow-y-auto p-4 space-y-4 custom-scrollbar">
          <div
            v-for="msg in messages"
            :key="msg.id"
            class="flex"
            :class="msg.role === 'user' ? 'justify-end' : 'justify-start'"
          >
            <div
              class="max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed"
              :class="[
                msg.role === 'user'
                  ? 'bg-blue-600 text-white rounded-tr-none'
                  : msg.role === 'system'
                    ? 'bg-red-900/50 text-red-200 border border-red-500/30'
                    : 'bg-gray-700 text-gray-100 rounded-tl-none',
              ]"
            >
              <div
                v-if="msg.role === 'system'"
                class="flex items-center gap-2 mb-2 font-bold"
              >
                <ServerCrash class="w-4 h-4" /> Error
              </div>
              <p class="whitespace-pre-line">{{ msg.text }}</p>
            </div>
          </div>

          <div v-if="isLoading" class="flex justify-start">
            <div
              class="bg-gray-700 rounded-2xl rounded-tl-none p-4 flex items-center gap-2"
            >
              <RefreshCw class="w-4 h-4 animate-spin text-gray-400" />
              <span class="text-gray-400 text-xs"
                >Retrieving context from Vector DB...</span
              >
            </div>
          </div>
        </div>

        <!-- Input Area -->
        <div class="p-4 bg-gray-800 border-t border-gray-700">
          <div class="relative">
            <input
              v-model="input"
              @keyup.enter="sendMessage"
              type="text"
              placeholder="프로젝트의 아키텍처에 대해 물어보세요..."
              class="w-full bg-gray-900 text-white pl-4 pr-12 py-3 rounded-xl border border-gray-600 focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all placeholder-gray-500"
              :disabled="isLoading"
            />
            <button
              @click="sendMessage"
              :disabled="!input.trim() || isLoading"
              class="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg bg-blue-600 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-500 transition-colors"
            >
              <Send class="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.custom-scrollbar::-webkit-scrollbar {
  width: 6px;
}
.custom-scrollbar::-webkit-scrollbar-track {
  background: rgba(31, 41, 55, 0.5);
}
.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(75, 85, 99, 0.5);
  border-radius: 10px;
}
</style>
