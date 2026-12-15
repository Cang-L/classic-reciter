<!-- src/App.vue -->
<script setup lang="ts">
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <div class="app">
    <header class="app-header">
      <RouterLink to="/" class="brand">大学语文背诵篇目</RouterLink>
    </header>
    <RouterView />
  </div>
</template>

<style>
* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: #f7f8fa;
  color: #222;
  font-family: "Noto Serif SC", "Songti SC", "SimSun", serif;
}

.app-header {
  padding: 14px 24px;
  border-bottom: 1px solid #e5e7eb;
  background: #fff;
}

.brand {
  color: #1677ff;
  font-size: 18px;
  font-weight: 700;
  text-decoration: none;
}
</style>