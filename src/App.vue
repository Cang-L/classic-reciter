<!-- src/App.vue -->
<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from 'vue-router'

const route = useRoute()
</script>

<template>
  <div class="app" :class="{ 'app--inner-page': route.name !== 'home' }">
    <header class=" app-header">
      <RouterLink to="/" class="brand">古文记诵——大学语文背诵篇目</RouterLink>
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
  font-family:
    "Source Han Sans",
    "Source Han Sans SC",
    "Source Han Sans CN",
    "思源黑体",
    "Noto Sans CJK SC",
    "Noto Sans SC",
    "PingFang SC",
    "Microsoft YaHei",
    "Hiragino Sans GB",
    sans-serif;
}

.app {
  position: relative;
  min-height: 100vh;
  min-height: 100dvh;
  isolation: isolate;
}

/* 桌面端切换为另一张背景图 */
@media (min-width: 768px) {
  .app::before {
    background-image: url('/asset/bg-desktop.webp');
  }
}

.app-header {
  padding: 14px 24px;
  border-bottom: 1px solid #e5e7eb;
  background: rgba(255, 255, 255, .7);
  -webkit-backdrop-filter: blur(5px);
  backdrop-filter: blur(5px);
}

.brand {
  color: rgb(27, 67, 50);
  font-size: 18px;
  font-weight: 700;
  text-decoration: none;
}

.app--inner-page {
  min-height: 100vh;
  min-height: 100dvh;
  background-color: #F6FAF7;
}
</style>