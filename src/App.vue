<script setup>
import Hero from "./components/Hero.vue";
import About from "./components/About.vue";
import TechStack from "./components/TechStack.vue";
import MainProject from "./components/MainProject.vue";
import ChatInterface from "./components/ChatInterface.vue";
</script>

<template>
  <div class="bg-gray-900 min-h-screen text-white font-inter">
    <main>
      <Hero />
      <About />
      <TechStack />
      <MainProject />
      <ChatInterface />
    </main>

    <footer
      class="py-8 text-center text-gray-500 text-sm border-t border-gray-800"
    >
      <p>&copy; 2026 Jeong Jaewoo. All rights reserved.</p>
      <p class="mt-2">Built with Vue 3, Tailwind CSS & Passion for Logic.</p>
    </footer>
  </div>
</template>

<style>
html {
  scroll-behavior: smooth;
}
</style>
