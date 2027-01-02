<script setup lang="ts">
import { computed, nextTick, ref, watch } from 'vue'
import type { QuizQuestion } from '../types/quiz'
import { normalizeAnswer } from '../utils/quiz'
import FavoriteButton from './FavoriteButton.vue'
import PageHeaderNav from './PageHeaderNav.vue'

const props = defineProps<{
    title: string
    questions: QuizQuestion[]
    mode: 'single' | 'overall'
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

const results = ref<boolean[]>([])  // 记录结果是否正确
const correctCount = computed(() => results.value.filter(Boolean).length)

const showHint = ref(false) //展示提示

watch(
    () => props.questions,
    () => {
        currentIndex.value = 0
        inputValue.value = ''
        errorMessage.value = ''
        correct.value = false
        finished.value = false
        showHint.value = false
        results.value = []      // 清空结果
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

    const userAnswer = normalizeAnswer(inputValue.value)
    if (!userAnswer) {
        errorMessage.value = '输入不能为空'
        return
    }

    const isCorrect = userAnswer === normalizeAnswer(question.answer)
    // 模拟测试中记录对错后自动进入下一题
    if (props.mode === 'overall') {
        results.value[currentIndex.value] = isCorrect
        goNext()
        return
    }

    if (isCorrect) {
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
    showHint.value = false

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

function toggleHint() {
    showHint.value = !showHint.value
}   // 点击灯泡图标切换提示卡片
function closeHint() {
    showHint.value = false
}   // 关闭提示
</script>

<template>
    <section class="quiz-page">
        <header class="quiz-header">
            <PageHeaderNav :show-favorite="props.mode !== 'overall' || finished" />
            <h1>{{ title }}</h1>
        </header>
        <!-- 在模拟测试时关闭收藏夹入口 -->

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
                <input ref="inputRef" id="quiz-answer-input" name="answer" v-model="inputValue" type="text"
                    :readonly="correct" placeholder="输入缺失的句子" autocomplete="off" aria-label="输入缺失的句子"
                    @keydown.enter="handleEnter" />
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
            <p v-if="props.mode === 'overall'" class="result-score">
                答对 {{ correctCount }} 题 / 共 {{ questions.length }} 题
            </p>

            <p class="result-tip">答案如下：</p>

            <ol class="result-list">
                <li v-for="(question, index) in questions" :key="question.id">
                    <p class="result-source">
                        {{ question.workAuthor }} 《{{ question.workTitle }}》
                    </p>

                    <div class="result-sentence">
                        <FavoriteButton :question="question" />

                        <p class="result-text">
                            {{ question.before }}<mark :class="{ 'mark--wrong': results[index] === false }">
                                {{ question.answer }}
                            </mark>{{ question.after }}
                        </p>
                    </div>
                </li>
            </ol>

            <div class="actions">
                <button type="button" @click="emit('restart')">重新测试</button>
            </div>
        </template>

        <div v-if="showHint && current" class="hint-overlay" @click.self="closeHint"></div>

        <div v-if="current && !finished" class="bottom-bar">
            <div v-if="props.mode === 'single'" class="hint-control">
                <div v-if="showHint && current" class="hint-card" role="dialog" aria-label="提示">
                    <p class="hint-answer">{{ current.answer }}</p>
                </div>

                <button type="button" class="hint-button" :aria-label="showHint ? '关闭提示' : '提示'"
                    :title="showHint ? '关闭提示' : '提示'" :aria-expanded="showHint" @click="toggleHint">
                    <span class="icon icon--hint" aria-hidden="true"></span>
                </button>
            </div>

            <FavoriteButton :question="current" large />
        </div>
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

.icon--hint {
    width: 32px;
    height: 32px;
    -webkit-mask-image: url('/cartoon-lightbulb-circle.svg');
    mask-image: url('/cartoon-lightbulb-circle.svg');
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
    border-bottom: 2px solid rgb(31, 111, 84);
    color: rgb(31, 111, 84);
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

.result-sentence {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    margin-top: 2px;
}

.result-text {
    margin: 0;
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

.result-score {
    margin: 16px 0 24px;
    font-size: 20px;
    font-weight: 600;
    color: rgb(27, 67, 50);
}

mark {
    padding: 0 2px;
    background: #fff1b8;
}

mark.mark--wrong {
    color: #cf1322;
    background: #ffe2e2;
}

.actions {
    display: flex;
    align-items: center;
    gap: 16px;
    margin-top: 24px;
}

.bottom-bar {
    position: fixed;
    left: 50%;
    bottom: 20px;
    z-index: 101;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    transform: translateX(-50%);
    pointer-events: none;
}

.hint-control {
    display: flex;
    align-items: center;
    justify-content: center;
}

.hint-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: none;
    border-radius: 20px;
    background: transparent;
    color: rgb(27, 67, 50);
    cursor: pointer;
    pointer-events: auto;
}

.hint-button:hover {
    color: rgb(64, 145, 108);
}

.hint-button:focus-visible {
    outline: 2px solid rgb(27, 67, 50);
    outline-offset: 2px;
}

.hint-overlay {
    position: fixed;
    inset: 0;
    z-index: 100;
    background: transparent;
}

.hint-card {
    position: absolute;
    left: 50%;
    bottom: calc(100% + 12px);
    z-index: 1;
    width: min(420px, calc(100vw - 40px));
    min-width: 0;
    padding: 18px 16px;
    border-radius: 20px;
    text-align: center;
    box-sizing: border-box;
    background: rgba(255, 255, 255, .7);
    -webkit-backdrop-filter: blur(5px);
    backdrop-filter: blur(5px);
    transform: translateX(-50%);
    pointer-events: auto;
    border: 1px solid rgba(27, 67, 50, 0.12);
    box-shadow:
        inset 0 0 0 1px rgba(255, 255, 255, 0.5),
        0 8px 24px rgba(27, 67, 50, 0.06);
}

.hint-answer {
    color: rgb(27, 67, 50);
    margin: 0;
    font-size: 20px;
    line-height: 2;
    overflow-wrap: anywhere;
    word-break: normal;
}
</style>
