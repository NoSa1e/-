<script setup>
import {
  Server,
  Database,
  Container,
  Cpu,
  BrainCircuit,
} from "lucide-vue-next";

const skills = [
  {
    category: "Backend (Main)",
    icon: Server,
    color: "text-blue-400",
    techs: ["Java", "Spring Boot", "JPA/Hibernate"],
  },
  {
    category: "AI & Backend",
    icon: BrainCircuit, // Using BrainCircuit from auto-import if available or need import
    color: "text-purple-400",
    techs: ["Python", "FastAPI", "LangChain"],
  },
  {
    category: "Database",
    icon: Database,
    color: "text-emerald-400",
    techs: ["MariaDB", "Redis", "ChromaDB"],
  },
  {
    category: "DevOps",
    icon: Container,
    color: "text-orange-400",
    techs: ["Docker", "Jenkins", "Nginx"],
  },
];
</script>

<template>
  <section class="py-24 bg-gray-800 text-white px-4">
    <div class="max-w-6xl mx-auto">
      <div class="text-center mb-16" data-aos="fade-up">
        <h2 class="text-3xl md:text-4xl font-bold mb-4">
          Tech <span class="text-blue-500">Stack</span>
        </h2>
        <p class="text-gray-400">
          안정적인 서비스 구축을 위한 기술 스택입니다.
        </p>
      </div>

      <div class="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div
          v-for="(skill, index) in skills"
          :key="index"
          class="bg-gray-900/50 p-6 rounded-xl border border-gray-700 hover:border-blue-500/50 transition-all duration-300 hover:-translate-y-2 group"
          data-aos="fade-up"
          :data-aos-delay="index * 100"
        >
          <div
            class="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center mb-4 group-hover:bg-gray-700 transition-colors"
          >
            <component :is="skill.icon" :class="['w-6 h-6', skill.color]" />
          </div>

          <h3 class="text-lg font-bold mb-4 text-gray-200">
            {{ skill.category }}
          </h3>

          <ul class="space-y-2">
            <li
              v-for="tech in skill.techs"
              :key="tech"
              class="flex items-center gap-2 text-gray-400 text-sm"
            >
              <span
                class="w-1.5 h-1.5 rounded-full bg-gray-600 group-hover:bg-blue-500 transition-colors"
              ></span>
              {{ tech }}
            </li>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
