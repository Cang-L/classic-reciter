<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import QuizRunner from '../components/QuizRunner.vue';
import { getWorkById, works } from '../data/works'
import type { QuizQuestion } from '../types/quiz'
import { createOverallQuestions, createWorkQuestions } from '../utils/quiz'

const props = defineProps<{
    mode: 'single' | 'overall'
    id?: string
}>()

const questions = ref<QuizQuestion[]>([])
const title = ref('')
const round = ref(0)

function load() {
    if (props.mode === 'overall') {
        title.value = '模拟测试'
        questions.value = createOverallQuestions(works, 30)
        return
    }

    const work = props.id ? getWorkById(props.id) : undefined
    if (!work) {
        title.value = '未找到该篇目'
        questions.value = []
        return
    }

    title.value = `背诵检测：${work.author}《${work.title}》`
    questions.value = createWorkQuestions(work)
}

function restart() {
    load()
    round.value += 1
}

watch(() => [props.mode, props.id], load, { immediate: true })

const runnerKey = computed(() => `${props.mode}:${props.id ?? ''}:${round.value}`)
</script>

<template>
    <QuizRunner :key="runnerKey" :title="title" :questions="questions" :mode="props.mode" @restart="restart" />
</template>