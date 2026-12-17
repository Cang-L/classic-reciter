<script setup lang="ts">
import { computed } from 'vue'
import { getWorkById } from '../data/works'

const props = defineProps<{ id: string }>()

const work = computed(() => getWorkById(props.id))
</script>

<template>
  <div class="reading-page">
    <RouterLink to="/" class="back-link" aria-label="返回首页" title="返回首页">
      <span class="back-icon" aria-hidden="true"></span>
    </RouterLink>
    <article v-if="work" class="reader">
      <header class="reader-header">
        <h1>{{ work.title }}</h1>
        <p class="meta">{{ work.dynasty }} · {{ work.author }}</p>
      </header>
      <section class="content">
        <p v-for="segment in work.segments" :key="segment.id" class="segment">
          {{ segment.text }}
        </p>
      </section>
    </article>
    <p v-else class="not-found">未找到该篇目</p>
  </div>
</template>

<style scoped>
.reading-page {
  max-width: 820px;
  margin: 0 auto;
  padding: 32px 20px;
}

.back-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  margin-bottom: 16px;
  color: rgb(27, 67, 50);
  text-decoration: none;
}

.back-link:hover {
  color: rgb(64, 145, 108);
}

.back-icon {
  display: block;
  width: 100%;
  height: 100%;
  background-color: currentColor;

  -webkit-mask: url('/house-circle-soft-shadow.svg') center / contain no-repeat;
  mask: url('/house-circle-soft-shadow.svg') center / contain no-repeat;
}

.reader {
  width: 100%;
}

.reader-header {
  margin-bottom: 32px;
  text-align: center;
}

.reader-header h1 {
  margin: 0;
  font-size: 28px;
}

.meta {
  margin-top: 10px;
  color: #666;
}

.segment {
  margin: 0 0 1em;
  font-size: 18px;
  line-height: 2.1;
}

.not-found {
  padding: 40px;
  text-align: center;
  color: #999;
}
</style>