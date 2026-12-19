import { ref } from 'vue'
import type { QuizQuestion } from '../types/quiz'

export interface FavoriteItem extends QuizQuestion {
    addedAt: number
}

const STORAGE_KEY = 'classic-reciter:favorites'

function readFavorites(): FavoriteItem[] {
    if (typeof window === 'undefined') return []

    try {
        const raw = window.localStorage.getItem(STORAGE_KEY)
        if (!raw) return []

        const parsed: unknown = JSON.parse(raw)
        if (!Array.isArray(parsed)) return []

        return parsed.filter(
            (item): item is FavoriteItem =>
                typeof item === 'object' &&
                item !== null &&
                typeof (item as FavoriteItem).id === 'string' &&
                typeof (item as FavoriteItem).sentence === 'string',
        )
    } catch {
        return []
    }
}

const favorites = ref<FavoriteItem[]>(readFavorites())

function writeFavorites() {
    if (typeof window === 'undefined') return

    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites.value))
    } catch {
        // localStorage 不可用时仅保留当前内存状态
    }
}

export function isFavorite(id: string) {
    return favorites.value.some((item) => item.id === id)
}

export function toggleFavorite(question: QuizQuestion) {
    const index = favorites.value.findIndex((item) => item.id === question.id)

    if (index >= 0) {
        favorites.value.splice(index, 1)
    } else {
        favorites.value.unshift({
            ...question,
            addedAt: Date.now(),
        })
    }

    writeFavorites()
}

export function useFavorites() {
    return {
        favorites,
        isFavorite,
        toggleFavorite,
    }
}