<script setup lang="ts">
import { works } from './data/works'
</script>

<template>
  <div class="layout">
    <nav class="sidebar">
      <RouterLink
        v-for="work in works"
        :key="work.id"
        :to="{ name: 'reading', params: { id: work.id } }"
      >
        {{ work.author }}《{{ work.title }}》
      </RouterLink>
    </nav>

    <main class="main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  min-height: 100vh;
}

.sidebar {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 260px;
  padding: 20px;
  border-right: 1px solid #eee;
}

.sidebar a {
  color: #333;
  text-decoration: none;
}

.sidebar a.router-link-active {
  color: #1677ff;
  font-weight: 600;
}

.main {
  flex: 1;
}
</style>