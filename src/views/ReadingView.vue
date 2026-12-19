<script setup lang="ts">
import { computed } from 'vue'
import { getWorkById } from '../data/works'
import PageHeaderNav from '../components/PageHeaderNav.vue'

const props = defineProps<{ id: string }>()

const work = computed(() => getWorkById(props.id))
</script>

<template>
  <div class="reading-page">
    <PageHeaderNav class="reading-nav" />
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

.reading-nav {
    margin-bottom: 16px;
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