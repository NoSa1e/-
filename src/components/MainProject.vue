<script setup>
import { onMounted, ref } from "vue";
import mermaid from "mermaid";
import {
  Database,
  ShieldCheck,
  BookOpen,
  AlertTriangle,
  CheckCircle2,
  ArrowDown,
} from "lucide-vue-next";

onMounted(() => {
  mermaid.initialize({ startOnLoad: true, theme: "dark" });
  mermaid.init(undefined, document.querySelectorAll(".mermaid"));
});
</script>

<template>
  <section class="py-24 bg-gray-900 text-white px-4">
    <div class="max-w-6xl mx-auto">
      <div class="mb-16" data-aos="fade-up">
        <div class="flex items-center gap-4 mb-4">
          <span class="w-16 h-1 bg-emerald-500 rounded-full"></span>
          <span class="text-emerald-400 font-semibold tracking-wide uppercase">Main Project</span>
        </div>
        <h2 class="text-3xl md:text-5xl font-bold mb-4">FreeBridge</h2>
        <p class="text-xl text-gray-400">
          AI Based Freelancer-Client Matching Platform
        </p>
      </div>

      <div class="grid lg:grid-cols-2 gap-12">
        <div class="space-y-8" data-aos="fade-right">
          <div class="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
            <div class="flex items-center justify-between mb-6">
              <h3 class="text-2xl font-bold flex items-center gap-2">
                <Database class="text-blue-400" />
                Hybrid Architecture
              </h3>
              <div class="flex gap-2">
                <span class="px-3 py-1 rounded-full bg-blue-500/20 text-blue-400 text-sm font-medium border border-blue-500/30">MariaDB</span>
                <span class="px-3 py-1 rounded-full bg-purple-500/20 text-purple-400 text-sm font-medium border border-purple-500/30">ChromaDB</span>
              </div>
            </div>

            <div class="mermaid bg-gray-900 p-4 rounded-lg overflow-x-auto">
              sequenceDiagram
                participant U as User
                participant S as SpringBoot
                participant R as Redis
                participant V as VectorDB
                participant D as MariaDB
                
                U->>S: Request Recommendation
                S->>R: Check Cache
                alt Cache Hit
                    R-->>S: Return Cached Data
                else Cache Miss
                    S->>V: Similarity Search
                    V-->>S: Return Vector IDs
                    S->>D: Fetch Meta Data & Filtering
                    D-->>S: Return Refined Details
                    S->>R: Save to Cache
                end
                S-->>U: Return Final Result
            </div>
            <p class="text-sm text-gray-500 mt-4 text-center">
              Structured Data(MariaDB) + Vector Data(ChromaDB) Hybrid Logic
            </p>
          </div>

          <div class="bg-gray-800/50 p-6 rounded-2xl border border-gray-700">
            <h3 class="text-xl font-bold mb-4 flex items-center gap-2">
              <ShieldCheck class="text-emerald-400" />
              System Reliability
            </h3>
            <div class="space-y-3">
              <div class="flex items-start gap-3">
                <div class="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <p class="text-sm text-gray-300"><strong>Redis Caching:</strong> 반복적인 추천 요청에 대한 DB 부하 분산 및 응답 일관성 유지</p>
              </div>
              <div class="flex items-start gap-3">
                <div class="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <p class="text-sm text-gray-300"><strong>Data Refinement:</strong> 정량 데이터 산정 시 이상치(Outlier) 제외 로직으로 추천 신뢰도 확보</p>
              </div>
              <div class="flex items-start gap-3">
                <div class="mt-1 w-1.5 h-1.5 rounded-full bg-emerald-500"></div>
                <p class="text-sm text-gray-300"><strong>Async Processing:</strong> FastAPI 연동 시 비동기 처리를 통한 다중 사용자 요청 안정화</p>
              </div>
            </div>
          </div>
        </div>

        <div class="space-y-6" data-aos="fade-left">
          <h3 class="text-2xl font-bold flex items-center gap-2 mb-4">
            <BookOpen class="text-orange-400" />
            Troubleshooting Log
          </h3>

          <div class="space-y-4">
            <div class="bg-gray-800 p-5 rounded-xl border-l-4 border-red-500">
              <h4 class="font-bold text-red-400 mb-2 flex items-center gap-2">
                <AlertTriangle class="w-4 h-4" /> Issue: Recommendation Conflicts
              </h4>
              <p class="text-gray-400 text-sm">
                RAG 기반 검색 결과가 도메인 필수 조건(기술스택, 경력 등)과 충돌하여 부적합한 데이터가 추천되는 현상 발생.
              </p>
            </div>

            <div class="flex justify-center text-gray-500">
              <ArrowDown class="w-6 h-6 animate-bounce" />
            </div>

            <div class="bg-gray-800 p-5 rounded-xl border-l-4 border-emerald-500">
              <h4 class="font-bold text-emerald-400 mb-2 flex items-center gap-2">
                <CheckCircle2 class="w-4 h-4" /> Solution: Fallback & Weight Logic
              </h4>
              <p class="text-gray-400 text-sm">
                임베딩 유사도 결과에 도메인 가중치를 결합하는 <strong>Hybrid Scoring</strong> 로직 도입. 
                <br /><br />
                검색 결과 부재 시 <strong>'High Rating', 'Verified Career'</strong> 기반의 <strong>Fallback 추천 흐름</strong>을 설계하여 무중단 서비스 구조를 구현.
                또한, 라이브러리 버전 정합성 문제를 공식 문서 대조를 통해 해결.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>