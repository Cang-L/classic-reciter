<script setup lang="ts">
import PageHeaderNav from '../components/PageHeaderNav.vue'
import FavoriteButton from '../components/FavoriteButton.vue'
import { useFavorites } from '../composables/useFavorites'

const { favorites } = useFavorites()
</script>

<template>
    <section class="favorites-page">
        <PageHeaderNav class="favorites-nav" :show-favorite="false" />

        <h1>收藏夹</h1>

        <p v-if="!favorites.length" class="empty">
            还没有收藏的句子
        </p>

        <ul v-else class="favorite-list">
            <li
                v-for="item in favorites"
                :key="item.id"
                class="favorite-item"
            >
                <p class="favorite-source">
                    {{ item.workDynasty }} · {{ item.workAuthor }} 《{{ item.workTitle }}》
                </p>

                <div class="favorite-sentence-row">
                    <FavoriteButton :question="item" />
                    <p class="favorite-sentence">
                        {{ item.before }}<mark>{{ item.answer }}</mark>{{ item.after }}
                    </p>
                </div>
            </li>
        </ul>
    </section>
</template>

<style scoped>
.favorites-page {
    max-width: 820px;
    margin: 0 auto;
    padding: 32px 20px 64px;
}

.favorites-nav {
    margin-bottom: 16px;
}

h1 {
    margin: 0 0 24px;
    font-size: 28px;
    text-align: center;
}

.empty {
    padding: 40px;
    text-align: center;
    color: #999;
}

.favorite-list {
    margin: 0;
    padding: 0;
    list-style: none;
}

.favorite-item + .favorite-item {
    margin-top: 24px;
    padding-top: 24px;
    border-top: 1px solid #e5e7eb;
}

.favorite-source {
    margin: 0 0 4px;
    color: #666;
    font-size: 14px;
}

.favorite-sentence-row {
    display: flex;
    align-items: flex-start;
    gap: 6px;
}

.favorite-sentence {
    margin: 0;
    font-size: 18px;
    line-height: 2;
}

mark {
    padding: 0 2px;
    background: #fff1b8;
}
</style>