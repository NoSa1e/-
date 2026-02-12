<script setup>
import { Github, Mail, ArrowDown } from "lucide-vue-next";

const scrollToAbout = () => {
  const aboutSection = document.getElementById("about");
  if (aboutSection) {
    aboutSection.scrollIntoView({ behavior: "smooth" });
  }
};
</script>

<template>
  <section
    class="min-h-screen flex flex-col justify-center items-center relative overflow-hidden bg-gray-900 text-white px-4"
  >
    <!-- Background Decor -->
    <div
      class="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-gray-900 to-gray-900"
    ></div>

    <div
      class="z-10 text-center max-w-4xl mx-auto space-y-8"
      data-aos="fade-up"
      data-aos-duration="1000"
    >
      <h2 class="text-blue-400 font-medium tracking-wider uppercase mb-4">
        Backend Developer
      </h2>
      <h1 class="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
        구조를 설계하고<br />
        <span
          class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400"
          >논리로 문제를 해결하는</span
        ><br />
        개발자 정재우입니다.
      </h1>

      <p class="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto">
        시스템 아키텍처 전체를 바라보고 데이터의 흐름을 먼저 고민합니다.<br />
        문제의 원인을 끝까지 추적하여 해결하고, 그 과정을 기록으로 남깁니다.
      </p>

      <div class="flex justify-center gap-6 mt-8">
        <a
          href="https://github.com/NoSa1e"
          target="_blank"
          class="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors border border-gray-700 hover:border-blue-500 group"
        >
          <Github class="w-6 h-6 text-gray-300 group-hover:text-blue-400" />
        </a>
        <a
          href="mailto:your.email@example.com"
          class="p-3 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors border border-gray-700 hover:border-emerald-500 group"
        >
          <Mail class="w-6 h-6 text-gray-300 group-hover:text-emerald-400" />
        </a>
      </div>
    </div>

    <!-- Scroll Indicator -->
    <div
      class="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce cursor-pointer"
      @click="scrollToAbout"
    >
      <ArrowDown
        class="w-8 h-8 text-gray-500 hover:text-white transition-colors"
      />
    </div>
  </section>
</template>
