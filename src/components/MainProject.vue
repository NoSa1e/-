<script setup>
import { onMounted, ref } from "vue";
import mermaid from "mermaid";
import {
  Database,
  Zap,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
  ArrowDown,
} from "lucide-vue-next";

onMounted(() => {
  mermaid.initialize({ startOnLoad: true, theme: "dark" });
  mermaid.init(undefined, document.querySelectorAll(".mermaid"));
});

const isDiagramVisible = ref(true);
</script>

<template>
  <section class="py-24 bg-gray-900 text-white px-4">
    <div class="max-w-6xl mx-auto">
      <div class="mb-16" data-aos="fade-up">
        <div class="flex items-center gap-4 mb-4">
          <span class="w-16 h-1 bg-emerald-500 rounded-full"></span>
          <span class="text-emerald-400 font-semibold tracking-wide uppercase"
            >Main Project</span
          >
        </div>
        <h2 class="text-3xl md:text-5xl font-bold mb-4">FreeBridge</h2>
        <p class="text-xl text-gray-400">
          AI Based Freelancer-Client Matching Platform
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-12">
        <!-- Left: Architecture & Logic -->
        <div class="space-y-8" data-aos="fade-right">
          <div class="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-2xl font-bold flex items-center gap-2">
                <Database class="text-blue-400" />
                Hybrid Architecture
              </h3>
              <div class="flex gap-2">
                <span
                  class="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm font-medium border border-blue-500/30"
                  >MariaDB</span
                >
                <span
                  class="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm font-medium border border-purple-500/30"
                  >ChromaDB</span
                >
              </div>
            </div>

            <div class="mermaid bg-gray-900 p-4 rounded-lg overflow-x-auto">
              sequenceDiagram participant U as User participant S as SpringBoot
              participant R as Redis participant V as VectorDB participant D as
              MariaDB U->>S: Request Recommendation S->>R: Check Cache alt Cache
              Hit R-->>S: Return Cached Data else Cache Miss S->>V: Similarity
              Search V-->>S: Return IDs S->>D: Fetch Meta Data D-->>S: Return
              Details S->>R: Save to Cache end S-->>U: Return Result
            </div>
            <p class="text-sm text-gray-500 mt-4 text-center">
              MariaDB(Structured) + ChromaDB(Vector) Interaction Flow
            </p>
          </div>

          <!-- Performance Metric -->
          <div class="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
            <h3 class="text-xl font-bold mb-4 flex items-center gap-2">
              <Zap class="text-yellow-400" />
              Performance Improvement
            </h3>
            <div class="flex items-center gap-4">
              <div
                class="flex-1 bg-gray-700 rounded-full h-8 relative overflow-hidden"
              >
                <div
                  class="absolute inset-y-0 left-0 bg-red-500/50 w-full flex items-center justify-center text-xs text-white"
                >
                  Before: 500ms
                </div>
              </div>
              <div class="text-2xl font-bold text-gray-500">→</div>
              <div
                class="flex-1 bg-gray-700 rounded-full h-8 relative overflow-hidden"
              >
                <div
                  class="absolute inset-y-0 left-0 bg-emerald-500 w-[10%] flex items-center justify-center text-xs text-white overflow-visible px-2 whitespace-nowrap"
                >
                  After: 50ms
                </div>
              </div>
            </div>
            <p class="mt-2 text-sm text-emerald-400 font-medium">
              90% Latency Reduction with Redis Caching
            </p>
          </div>
        </div>

        <!-- Right: Problem Solving -->
        <div class="space-y-6" data-aos="fade-left">
          <h3 class="text-2xl font-bold flex items-center gap-2 mb-4">
            <BookOpen class="text-orange-400" />
            Troubleshooting Log
          </h3>

          <div class="space-y-4">
            <div class="bg-gray-800 p-5 rounded-xl border-l-4 border-red-500">
              <h4 class="font-bold text-red-400 mb-2 flex items-center gap-2">
                <AlertTriangle class="w-4 h-4" /> Issue: Recommendation Failure
              </h4>
              <p class="text-gray-400 text-sm">
                사용자 데이터가 부족한 초기 단계(Cold Start)에서 추천 로직이 빈
                배열을 반환하여 UI가 깨지는 현상 발생.
              </p>
            </div>

            <div class="flex justify-center text-gray-500">
              <ArrowDown class="w-6 h-6 animate-bounce" />
            </div>

            <div
              class="bg-gray-800 p-5 rounded-xl border-l-4 border-emerald-500"
            >
              <h4
                class="font-bold text-emerald-400 mb-2 flex items-center gap-2"
              >
                <CheckCircle2 class="w-4 h-4" /> Solution: Fallback Logic
              </h4>
              <p class="text-gray-400 text-sm">
                추천 결과가 없을 경우,
                <strong>'Member Since', 'High Rating'</strong> 등 규칙
                기반(Rule-based) 추천 리스트를 반환하도록 Fallback 로직 설계.
                <br /><br />
                또한, 라이브러리 간 버전 호환성 문제(Spring Boot 3.x vs
                Swagger)를 공식 문서 대조를 통해 해결.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
