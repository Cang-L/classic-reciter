<script setup lang="ts">
import { ref } from 'vue'
import FavoriteButton from '../components/FavoriteButton.vue'
import PageHeaderNav from '../components/PageHeaderNav.vue'
import { works } from '../data/works'
import type { QuizQuestion } from '../types/quiz'
import { createOverallQuestions } from '../utils/quiz'

const questions = ref<QuizQuestion[]>(createOverallQuestions(works, 30))
const showAnswers = ref(false)

function restart() {
    questions.value = createOverallQuestions(works, 30)
    showAnswers.value = false
    window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
    <section class="worksheet-page">
        <header class="worksheet-header">
            <PageHeaderNav />
            <h1>模拟测试 · 练习册</h1>
            <p class="worksheet-tip">
                共 {{ questions.length }} 题，完成后可在页面底部查看答案。
            </p>
        </header>

        <p v-if="!questions.length" class="empty">暂无测试内容</p>

        <ol v-else class="worksheet-list">
            <li v-for="question in questions" :key="question.id">
                <p class="worksheet-source">
                    {{ question.workAuthor }} 《{{ question.workTitle }}》
                </p>

                <div class="worksheet-sentence">
                    <FavoriteButton :question="question" />

                    <p class="worksheet-text">
                        <span>{{ question.before }}</span>
                        <mark v-if="showAnswers">{{ question.answer }}</mark>
                        <span v-else class="blank">（　　）</span>
                        <span>{{ question.after }}</span>
                    </p>
                </div>
            </li>
        </ol>

        <div class="actions">
            <button
                type="button"
                :aria-pressed="showAnswers"
                :disabled="!questions.length"
                @click="showAnswers = !showAnswers"
            >
                {{ showAnswers ? '隐藏答案' : '显示答案' }}
            </button>
            <button type="button" class="actions__restart" @click="restart">
                重新测试
            </button>
        </div>
    </section>
</template>

<style scoped>
.worksheet-page {
    max-width: 860px;
    margin: 0 auto;
    padding: 32px 20px 64px;
}

.worksheet-header h1 {
    margin: 16px 0 8px;
    font-size: 24px;
}

.worksheet-tip {
    margin: 0 0 24px;
    color: #666;
}

.worksheet-list {
    line-height: 2;
}

.worksheet-source {
    margin-bottom: 0;
    color: #666;
}

.worksheet-sentence {
    display: flex;
    align-items: flex-start;
    gap: 6px;
    margin-top: 2px;
}

.worksheet-text {
    margin: 0;
}

.blank {
    display: inline-block;
    min-width: 6em;
    padding: 0 0.35em;
    border-bottom: 2px solid rgb(31, 111, 84);
    color: rgb(31, 111, 84);
    text-align: center;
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

.actions button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 10px 18px;
    border: 1px solid rgb(27, 67, 50);
    border-radius: 6px;
    background: rgb(27, 67, 50);
    color: #fff;
    font-size: 16px;
    cursor: pointer;
}

.actions button:hover {
    background: rgb(64, 145, 108);
    border-color: rgb(64, 145, 108);
}

.actions button:focus-visible {
    outline: 2px solid rgb(27, 67, 50);
    outline-offset: 2px;
}

.actions button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
}

.actions .actions__restart {
    background: transparent;
    color: rgb(27, 67, 50);
}

.actions .actions__restart:hover {
    background: rgba(27, 67, 50, 0.08);
    border-color: rgb(27, 67, 50);
}

.empty {
    color: #999;
}
</style>