<script setup lang="ts">
import { computed } from 'vue'
import { useFavorites } from '../composables/useFavorites'
import type { QuizQuestion } from '../types/quiz'

const props = withDefaults(
    defineProps<{
        question: QuizQuestion
        large?: boolean
    }>(),
    {
        large: false,
    },
)

const { isFavorite, toggleFavorite } = useFavorites()

const active = computed(() => isFavorite(props.question.id))
</script>

<template>
    <button
        type="button"
        class="favorite-button"
        :class="{
            'favorite-button--active': active,
            'favorite-button--large': props.large,
        }"
        :aria-label="active ? '取消收藏' : '收藏'"
        :title="active ? '取消收藏' : '收藏'"
        :aria-pressed="active"
        @click.stop="toggleFavorite(props.question)"
    >
        <span class="favorite-icon" aria-hidden="true"></span>
    </button>
</template>

<style scoped>
.favorite-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 32px;
    width: 32px;
    height: 32px;
    padding: 0;
    border: none;
    border-radius: 50%;
    background: transparent;
    color: #9aa5a0;
    cursor: pointer;
    pointer-events: auto;
}

.favorite-button:hover {
    color: rgb(64, 145, 108);
}

.favorite-button:focus-visible {
    outline: 2px solid rgb(27, 67, 50);
    outline-offset: 2px;
}

.favorite-button--active {
    color: #d99b2b;
}

.favorite-button--active:hover {
    color: #c88a2e;
}

.favorite-button--large {
    flex-basis: 44px;
    width: 44px;
    height: 44px;
}

.favorite-icon {
    display: block;
    width: 28px;
    height: 28px;
    background-color: currentColor;
    -webkit-mask: url('/cartoon-star.svg') center / contain no-repeat;
    mask: url('/cartoon-star.svg') center / contain no-repeat;
}

.favorite-button--large .favorite-icon {
    width: 32px;
    height: 32px;
}
</style>