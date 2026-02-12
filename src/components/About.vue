<script setup>
import { ChefHat, Code2, Lightbulb, Search } from "lucide-vue-next";
</script>

<template>
  <section id="about" class="py-24 bg-gray-900 text-white overflow-hidden">
    <div class="max-w-6xl mx-auto px-4">
      <div class="flex flex-col md:flex-row items-center gap-16">
        <div class="relative w-full md:w-1/2" data-aos="fade-right">
          <div class="aspect-square rounded-2xl bg-gradient-to-br from-emerald-500/20 to-blue-500/20 border border-gray-700 flex items-center justify-center p-12">
            <div class="grid grid-cols-2 gap-4">
              <div class="p-6 bg-gray-800 rounded-xl border border-gray-700 flex flex-col items-center gap-3">
                <ChefHat class="w-10 h-10 text-orange-400" />
                <span class="text-xs text-gray-400 font-medium">Precision</span>
              </div>
              <div class="p-6 bg-gray-800 rounded-xl border border-gray-700 flex flex-col items-center gap-3 mt-8">
                <Code2 class="w-10 h-10 text-blue-400" />
                <span class="text-xs text-gray-400 font-medium">Logic</span>
              </div>
            </div>
            <div class="absolute -top-4 -left-4 w-24 h-24 bg-emerald-500/10 rounded-full blur-3xl"></div>
            <div class="absolute -bottom-4 -right-4 w-24 h-24 bg-blue-500/10 rounded-full blur-3xl"></div>
          </div>
        </div>

        <div class="w-full md:w-1/2 space-y-6" data-aos="fade-left">
          <div class="inline-block px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium mb-2">
            My Journey
          </div>
          <h2 class="text-4xl font-bold leading-tight">
            요리의 정성에서<br />
            <span class="text-emerald-400">백엔드의 논리</span>로
          </h2>
          <p class="text-gray-400 leading-relaxed">
            한때는 요리사를 꿈꿨습니다. 하지만 반복 작업보다 <strong>구조를 설계하고 논리를 개선하는 과정</strong>에서 더 큰 즐거움을 느끼는 자신을 발견했습니다. 고등학교 시절 파이썬 수업에서 로직 하나로 결과가 바뀌는 경험은 제 인생의 전환점이 되었습니다.
          </p>
          <p class="text-gray-400 leading-relaxed">
            컴퓨터공학을 전공하며 쌓은 탄탄한 기초 위에, 부트캠프를 통해 Java와 Spring Boot 기반의 대규모 서비스를 경험했습니다. 단순히 기능을 구현하는 것을 넘어 <strong>"왜 이 설계가 필요한가"</strong>를 먼저 고민하는 Top-down 사고방식을 지향합니다.
          </p>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
            <div class="flex items-start gap-3">
              <div class="p-2 bg-gray-800 rounded-lg text-emerald-400">
                <Search class="w-5 h-5" />
              </div>
              <div>
                <h4 class="font-bold text-gray-200 text-sm">집요한 추적</h4>
                <p class="text-xs text-gray-500">문제 원인을 끝까지 파헤쳐 해결합니다.</p>
              </div>
            </div>
            <div class="flex items-start gap-3">
              <div class="p-2 bg-gray-800 rounded-lg text-blue-400">
                <Lightbulb class="w-5 h-5" />
              </div>
              <div>
                <h4 class="font-bold text-gray-200 text-sm">기록과 개선</h4>
                <p class="text-xs text-gray-500">학습 내용을 자산화하여 성장합니다.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>