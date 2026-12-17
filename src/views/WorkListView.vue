<script setup lang="ts">
import { works } from '../data/works'

const props = defineProps<{
    mode: 'read' | 'single-test'
}>()
</script>

<template>
    <section class="work-list-page">
        <RouterLink to="/" class="back-link" aria-label="返回首页" title="返回首页">
            <span class="back-icon" aria-hidden="true"></span>
        </RouterLink>

        <h1>{{ props.mode === 'read' ? '浏览原文' : '背诵检测' }}</h1>
        <p class="tip">
            {{ props.mode === 'read' ? '选择浏览篇目' : '选择测试篇目' }}
        </p>

        <ul class="work-list">
            <li v-for="work in works" :key="work.id">
                <RouterLink :to="props.mode === 'read'
                    ? { name: 'reading', params: { id: work.id } }
                    : { name: 'single-test-run', params: { id: work.id } }">
                    <span class="work-title">{{ work.title }}</span>
                    <span class="work-meta">{{ work.dynasty }} · {{ work.author }}</span>
                </RouterLink>
            </li>
        </ul>
    </section>
</template>

<style scoped>
.work-list-page {
    max-width: 860px;
    margin: 0 auto;
    padding: 32px 20px 64px;
}

.back-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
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

.tip {
    color: #666;
}

.work-list {
    margin: 24px 0 0;
    padding: 0;
    list-style: none;
}

.work-list li+li {
    border-top: 1px solid #eee;
}

.work-list a {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 16px;
    padding: 16px 4px;
    color: #222;
    text-decoration: none;
}

.work-list a:hover {
    color: rgb(64, 145, 108);
}

.work-title {
    font-size: 18px;
}

.work-meta {
    color: rgb(27, 67, 50);
    font-size: 14px;
}
</style>
