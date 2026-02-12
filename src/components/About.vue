<script setup>
import { ChefHat, Code2, BrainCircuit } from "lucide-vue-next";
</script>

<template>
  <section id="about" class="py-24 bg-gray-900 text-white px-4 relative">
    <div class="max-w-6xl mx-auto">
      <div class="grid md:grid-cols-2 gap-16 items-center">
        <!-- Story Column -->
        <div class="space-y-8" data-aos="fade-right">
          <div class="flex items-center gap-4 mb-6">
            <span class="w-16 h-1 bg-blue-500 rounded-full"></span>
            <span class="text-blue-400 font-semibold tracking-wide uppercase"
              >About Me</span
            >
          </div>

          <h2 class="text-3xl md:text-4xl font-bold mb-6">
            From <span class="text-orange-400">Chef</span> to
            <span class="text-blue-400">Developer</span>
          </h2>

          <div class="space-y-6 text-gray-300 leading-relaxed">
            <p>
              요리사 지망생이었던 저는, 우연히 접한 파이썬 로직의 명확성에
              매료되어 개발자의 길로 들어섰습니다. 주방에서의 경험은 저에게
              <strong>'준비(Mise en place)'</strong>와
              <strong>'프로세스'</strong>의 중요성을 가르쳐주었습니다.
            </p>
            <p>
              이러한 경험은 현재의 <strong>Top-down 사고방식</strong>으로
              이어졌습니다. 코드를 작성하기 전 전체 시스템의 구조를 먼저
              설계하고, 데이터가 흘러가는 길을 명확히 한 뒤 구현에 들어갑니다.
            </p>
            <blockquote
              class="border-l-4 border-emerald-500 pl-6 italic text-gray-400 py-2 bg-gray-800/50 rounded-r-lg"
            >
              "문제 원인을 끝까지 추적해 해결하고, 학습 내용을 기록하며
              개선한다."
            </blockquote>
          </div>
        </div>

        <!-- Cards Column -->
        <div class="grid gap-6" data-aos="fade-left">
          <div
            class="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1"
          >
            <div
              class="w-12 h-12 rounded-lg bg-orange-500/20 flex items-center justify-center mb-4 text-orange-400"
            >
              <ChefHat />
            </div>
            <h3 class="text-xl font-bold mb-2">Process-Oriented</h3>
            <p class="text-gray-400 text-sm">
              요리 레시피 처럼 명확한 순서와 체계적인 프로세스를 준수합니다.
            </p>
          </div>

          <div
            class="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1"
          >
            <div
              class="w-12 h-12 rounded-lg bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400"
            >
              <Code2 />
            </div>
            <h3 class="text-xl font-bold mb-2">Structure First</h3>
            <p class="text-gray-400 text-sm">
              구현 전 설계를 우선시하며, Top-down 방식으로 전체를 조망합니다.
            </p>
          </div>

          <div
            class="p-6 rounded-2xl bg-gray-800/50 border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-1"
          >
            <div
              class="w-12 h-12 rounded-lg bg-emerald-500/20 flex items-center justify-center mb-4 text-emerald-400"
            >
              <BrainCircuit />
            </div>
            <h3 class="text-xl font-bold mb-2">Logic Driven</h3>
            <p class="text-gray-400 text-sm">
              감보다는 명확한 논리와 데이터를 근거로 문제를 해결합니다.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
