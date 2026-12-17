<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import type { QuizQuestion } from '../types/quiz'
import { normalizeAnswer } from '../utils/quiz'

const props = defineProps<{
    title: string
    questions: QuizQuestion[]
}>()

const emit = defineEmits<{
    (event: 'restart'): void
}>()

const currentIndex = ref(0)                             // 当前题目
const inputValue = ref('')                              // 用户输入内容
const errorMessage = ref('')                            // 错误提示
const correct = ref(false)                              // 当前题目是否正确
const finished = ref(false)                             // 是否完成题目
const inputRef = ref<HTMLInputElement | null>(null)     // 输入框DOM引用，用于自动对焦

const current = computed(() => props.questions[currentIndex.value] ?? null) // 当前题目
const total = computed(() => props.questions.length)                        // 总共题目
const actionLabel = computed(() => {
    if (!correct.value) return '提交'
    return currentIndex.value === total.value - 1 ? '查看结果' : '下一题'
})

watch(
    () => props.questions,
    () => {
        currentIndex.value = 0
        inputValue.value = ''
        errorMessage.value = ''
        correct.value = false
        finished.value = false
    },
)       // 父组件重新生成题目时，组件自动重置到第一题

async function focusInput() {
    await nextTick()    // 等DOM更新完后聚焦输入框
    inputRef.value?.focus()
}

function submit() {
    const question = current.value
    if (!question || finished.value) return

    // 填写正确后进入下一题或者查看结果
    if (correct.value) {
        goNext()
        return
    }

    if (!inputValue.value.trim()) {
        errorMessage.value = '输入不能为空'
        return
    }

    if (normalizeAnswer(inputValue.value) === normalizeAnswer(question.answer)) {
        correct.value = true
        errorMessage.value = ''
        return
    }

    // 回答错误，清空输入
    errorMessage.value = '回答不正确，请重新输入'
    inputValue.value = ''
    focusInput()
}

// 答对后按回车进入下一题或查看结果
function handleEnter(event: KeyboardEvent) {
    if (!correct.value || event.isComposing) return
    event.preventDefault()
    submit()
}

// 进入下一题
function goNext() {
    if (currentIndex.value >= total.value - 1) {
        finished.value = true
        return
    }

    currentIndex.value += 1
    inputValue.value = ''
    errorMessage.value = ''
    correct.value = false
    focusInput()
}
</script>

<template>
    <section class="quiz-page">
        <header class="quiz-header">
            <RouterLink to="/" class="back-link" aria-label="返回首页" title="返回首页">
                <span class="icon icon--home" aria-hidden="true"></span>
            </RouterLink>
            <h1>{{ title }}</h1>
        </header>

        <p v-if="!questions.length" class="empty">暂无测试内容</p>

        <template v-else-if="!finished && current">
            <p class="progress">{{ currentIndex + 1 }} / {{ total }} 题</p>
            <p class="source">
                {{ current.workAuthor }} 《{{ current.workTitle }}》
            </p>

            <p class="sentence">
                <span>{{ current.before }}</span>
                <span class="blank" :class="{ 'blank--correct': correct }">
                    {{ correct ? current.answer : '（　　）' }}
                </span>
                <span>{{ current.after }}</span>
            </p>

            <form class="answer-form" @submit.prevent="submit">
                <input ref="inputRef" v-model="inputValue" type="text" :readonly="correct" placeholder="输入缺失的句子"
                    autocomplete="off" @keydown.enter="handleEnter" />
                <button type="submit" :aria-label="actionLabel" :title="actionLabel">
                    <span class="icon icon--action" :class="correct ? 'icon--next' : 'icon--check'"
                        aria-hidden="true"></span>
                </button>
            </form>

            <p v-if="errorMessage" class="error"> {{ errorMessage }}</p>
            <p v-if="correct" class="success">答案正确</p>
        </template>

        <template v-else-if="finished">
            <h2>测试完成</h2>
            <p class="result-tip">答案如下：</p>

            <ol class="result-list">
                <li v-for="(question, index) in questions" :key="question.id">
                    <p class="result-source">
                        {{ question.workAuthor }} 《{{ question.workTitle }}》
                    </p>

                    <p class="result-sentence">
                        {{ question.before }}<mark>{{ question.answer }}</mark>{{ question.after }}
                    </p>
                </li>
            </ol>

            <div class="actions">
                <button type="button" @click="emit('restart')">重新测试</button>
            </div>
        </template>
    </section>
</template>

<style scoped>
.quiz-page {
    max-width: 860px;
    margin: 0 auto;
    padding: 32px 20px 64px;
}

.quiz-header h1 {
    font-size: 24px;
    margin: 16px 0 24px;
}

.back-link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    color: rgb(27, 67, 50);
    text-decoration: none;
}

.back-link:hover {
    color: rgb(64, 145, 108);
}

.icon {
    display: block;
    background-color: currentColor;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    -webkit-mask-size: contain;
    mask-size: contain;
}

.icon--home {
    width: 100%;
    height: 100%;
    -webkit-mask-image: url('/house-circle-soft-shadow.svg');
    mask-image: url('/house-circle-soft-shadow.svg');
}

.icon--action {
    width: var(--control-height);
    height: var(--control-height);
}

.icon--next {
    -webkit-mask-image: url('/arrow-sign-pointing-right.svg');
    mask-image: url('/arrow-sign-pointing-right.svg');
}

.icon--check {
    -webkit-mask-image: url('/geometric-tick-check.svg');
    mask-image: url('/geometric-tick-check.svg');
}

.progress,
.source {
    color: #666;
}

.sentence {
    font-size: 20px;
    line-height: 2.2;
    margin: 16px 0 24px;
}

.blank {
    display: inline-block;
    min-width: 6em;
    padding: 0 0.35em;
    border-bottom: 2px solid rgb(27, 67, 50);
    color: rgb(27, 67, 50);
    text-align: center;
}

.blank--correct {
    border-color: #16a34a;
    color: #16a34a;
}

.answer-form {
    --control-height: 44px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 10px;
}

.answer-form input {
    flex: 1 1 280px;
    height: var(--control-height);
    padding: 10px 12px;
    box-sizing: border-box;
    font-size: 16px;
    border: 1px solid #ccc;
    border-radius: 20px;
}

.answer-form input:read-only {
    color: #666;
    background: #f5f5f5;
}

.answer-form button,
.actions button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    border: none;
    cursor: pointer;
}

.answer-form button {
    flex: 0 0 var(--control-height);
    width: var(--control-height);
    height: var(--control-height);
    padding: 0;
    border-radius: 50%;
    background: transparent;
    color: rgb(27, 67, 50);
}

.answer-form button:hover {
    background: transparent;
    color: rgb(64, 145, 108);
}

.answer-form button:focus-visible {
    outline: 2px solid rgb(27, 67, 50);
    outline-offset: 2px;
}

.actions button {
    padding: 10px 18px;
    border-radius: 6px;
    background: rgb(27, 67, 50);
    color: #fff;
}

.actions button:hover {
    background: rgb(64, 145, 108);
}

.error {
    color: #dc2626;
}

.success {
    color: #16a34a;
}

.empty {
    color: #999;
}

.result-list {
    line-height: 2;
}

.result-source {
    color: #666;
    margin-bottom: 0;
}

.result-sentence {
    margin-top: 2px;
}

mark {
    padding: 0 2px;
    background: #fff1b8;
}

.actions {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 24px;
}
</style>
