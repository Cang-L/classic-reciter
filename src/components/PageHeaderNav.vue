<script setup lang="ts">
const props = withDefaults(
    defineProps<{
        showFavorite?: boolean
    }>(),
    {
        showFavorite: true,
    },
)
</script>

<template>
    <nav class="page-nav" aria-label="页面导航">
        <RouterLink
            to="/"
            class="page-nav__link"
            aria-label="返回首页"
            title="返回首页"
        >
            <span
                class="page-nav__icon page-nav__icon--home"
                aria-hidden="true"
            ></span>
        </RouterLink>

        <RouterLink
            v-if="props.showFavorite"
            to="/favorites"
            class="page-nav__link"
            aria-label="收藏夹"
            title="收藏夹"
        >
            <span
                class="page-nav__icon page-nav__icon--favorite"
                aria-hidden="true"
            ></span>
        </RouterLink>
    </nav>
</template>

<style scoped>
.page-nav {
    display: flex;
    align-items: center;
    gap: 6px;
}

.page-nav__link {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    width: 32px;
    height: 32px;
    color: rgb(27, 67, 50);
    text-decoration: none;
}

.page-nav__link:hover {
    color: rgb(64, 145, 108);
}

.page-nav__icon {
    display: block;
    width: 100%;
    height: 100%;
    background-color: currentColor;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    -webkit-mask-size: contain;
    mask-size: contain;
}

.page-nav__icon--home {
    -webkit-mask-image: url('/house-circle-soft-shadow.svg');
    mask-image: url('/house-circle-soft-shadow.svg');
}

.page-nav__icon--favorite {
    -webkit-mask-image: url('/star-circle-soft-shadow.svg');
    mask-image: url('/star-circle-soft-shadow.svg');
}
</style>