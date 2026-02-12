<script setup>
import { ref, onMounted, nextTick } from "vue";
import { Send, User, Bot, Server, ShieldCheck, Database } from "lucide-vue-next";

const messages = ref([]);
const newMessage = ref("");
const isServerOnline = ref(true); // RAG 서버 상태 시뮬레이션
const chatContainer = ref(null);
const isTyping = ref(false);

const scrollToBottom = async () => {
  await nextTick();
  if (chatContainer.value) {
    chatContainer.value.scrollTop = chatContainer.value.scrollHeight;
  }
};

// 초기 가이드 메시지
onMounted(() => {
  isTyping.value = true;
  setTimeout(() => {
    messages.value.push({
      id: Date.now(),
      role: "assistant",
      text: "안녕하세요! 정재우의 포트폴리오 챗봇입니다. 포트폴리오를 모두 살펴보셨나요? 저에 대해 더 궁금한 점이 있다면 무엇이든 물어보세요!",
      suggestions: ["요리사에서 전향한 이유?", "FreeBridge 프로젝트의 RAG 구조", "사용 가능한 기술 스택"],
    });
    isTyping.value = false;
    scrollToBottom();
  }, 1000);
});

const handleSendMessage = async (text) => {
  const input = text || newMessage.value;
  if (!input.trim()) return;

  // 유저 메시지 추가
  messages.value.push({ id: Date.now(), role: "user", text: input });
  newMessage.value = "";
  scrollToBottom();

  isTyping.value = true;

  // RAG 서버 상태 체크 및 응답 시뮬레이션
  setTimeout(() => {
    isTyping.value = false;
    if (!isServerOnline.value) {
      messages.value.push({
        id: Date.now(),
        role: "assistant",
        text: "⚠️ 현재 RAG 서버와 통신할 수 없습니다. 잠시 후 다시 시도해 주시거나 이메일(aoanf12@email.com)로 문의주세요!",
        isError: true,
      });
    } else {
      // 실제 구현 시 여기서 FastAPI로 API 요청
      messages.value.push({
        id: Date.now(),
        role: "assistant",
        text: "정재우님은 MariaDB와 ChromaDB를 결합한 하이브리드 아키텍처를 통해 데이터의 정확도와 검색 속도를 동시에 잡았습니다. 특히 FreeBridge 프로젝트에서 Fallback 로직을 설계하여 시스템 안정성을 높인 경험이 있습니다.",
        source: "project_freebridge.md",
      });
    }
    scrollToBottom();
  }, 1500);
};
</script>

<template>
  <section id="chat" class="py-24 bg-gray-900 px-4">
    <div class="max-w-4xl mx-auto bg-gray-800 rounded-3xl border border-gray-700 shadow-2xl overflow-hidden flex flex-col h-[600px]">
      <div class="p-6 border-b border-gray-700 flex items-center justify-between bg-gray-800/50">
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 text-emerald-400">
            <Bot class="w-6 h-6" />
          </div>
          <div>
            <h3 class="font-bold text-gray-100">재우봇 (AI Assistant)</h3>
            <div class="flex items-center gap-1.5">
              <span :class="['w-2 h-2 rounded-full', isServerOnline ? 'bg-emerald-500' : 'bg-red-500']"></span>
              <span class="text-xs text-gray-400">{{ isServerOnline ? 'RAG Server Online' : 'Server Offline' }}</span>
            </div>
          </div>
        </div>
        <button @click="isServerOnline = !isServerOnline" class="text-xs bg-gray-700 hover:bg-gray-600 px-3 py-1.5 rounded-lg border border-gray-600 transition-colors">
          Toggle Status
        </button>
      </div>

      <div ref="chatContainer" class="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        <div v-for="msg in messages" :key="msg.id" :class="['flex w-full', msg.role === 'user' ? 'justify-end' : 'justify-start']">
          <div :class="['max-w-[80%] space-y-2', msg.role === 'user' ? 'flex flex-row-reverse gap-3' : 'flex gap-3']">
            <div :class="['w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center border', 
              msg.role === 'user' ? 'bg-blue-500/20 border-blue-500/30 text-blue-400' : 'bg-gray-700 border-gray-600 text-emerald-400']">
              <User v-if="msg.role === 'user'" class="w-4 h-4" />
              <Bot v-else class="w-4 h-4" />
            </div>

            <div class="space-y-2">
              <div :class="['px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm',
                msg.role === 'user' ? 'bg-emerald-600 text-white rounded-tr-none' : 'bg-gray-700 text-gray-100 border border-gray-600 rounded-tl-none',
                msg.isError ? 'border-red-500/50 bg-red-500/10 text-red-200' : '']">
                {{ msg.text }}
              </div>
              
              <div v-if="msg.source" class="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono">
                <Database class="w-3 h-3" /> Source: {{ msg.source }}
              </div>

              <div v-if="msg.suggestions" class="flex flex-wrap gap-2 mt-2">
                <button v-for="opt in msg.suggestions" :key="opt" @click="handleSendMessage(opt)"
                  class="text-xs px-3 py-1.5 rounded-full bg-gray-800 border border-gray-700 hover:border-emerald-500/50 hover:bg-gray-750 transition-all text-gray-400">
                  {{ opt }}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div v-if="isTyping" class="flex gap-3">
          <div class="w-8 h-8 rounded-full bg-gray-700 border border-gray-600 flex items-center justify-center text-emerald-400">
            <Bot class="w-4 h-4" />
          </div>
          <div class="bg-gray-700 px-4 py-3 rounded-2xl rounded-tl-none border border-gray-600">
            <div class="flex gap-1">
              <span class="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
              <span class="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.2s]"></span>
              <span class="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0.4s]"></span>
            </div>
          </div>
        </div>
      </div>

      <div class="p-6 border-t border-gray-700 bg-gray-800/50">
        <form @submit.prevent="handleSendMessage()" class="flex gap-3">
          <input v-model="newMessage" type="text" placeholder="궁금한 내용을 입력하세요..."
            class="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-emerald-500/50 transition-all" />
          <button type="submit" :disabled="!newMessage.trim() || isTyping"
            class="bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 disabled:cursor-not-allowed p-3 rounded-xl transition-all shadow-lg shadow-emerald-500/20">
            <Send class="w-5 h-5" />
          </button>
        </form>
      </div>
    </div>
  </section>
</template>