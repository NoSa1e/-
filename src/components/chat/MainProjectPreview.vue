<script setup>
import { Database, Zap, BookOpen } from "lucide-vue-next";
</script>

<template>
  <div
    class="bg-gray-900 rounded-xl overflow-hidden border border-gray-700 w-full max-w-md mt-2"
  >
    <div
      class="p-4 border-b border-gray-700 flex justify-between items-center bg-gray-800/50"
    >
      <h3 class="font-bold text-emerald-400">FreeBridge</h3>
      <span class="text-xs px-2 py-1 rounded bg-gray-800 border border-gray-600"
        >AI Matching Platform</span
      >
    </div>

    <div class="p-4 space-y-3">
      <div class="flex items-center gap-3 text-sm text-gray-300">
        <Database class="w-4 h-4 text-blue-400" />
        <span>Hybrid DB (MariaDB + ChromaDB)</span>
      </div>
      <div class="flex items-center gap-3 text-sm text-gray-300">
        <Zap class="w-4 h-4 text-yellow-400" />
        <span>Redis Caching (500ms → 50ms)</span>
      </div>
      <div class="flex items-center gap-3 text-sm text-gray-300">
        <BookOpen class="w-4 h-4 text-orange-400" />
        <span>RAG Fallback Logic</span>
      </div>
    </div>
  </div>
</template>
