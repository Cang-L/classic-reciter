<template>
    <main class="home">
        <div class="entries">
            <RouterLink class="entry" to="/read">
                <strong>浏览原文</strong>
            </RouterLink>

            <RouterLink class="entry" to="/single-test">
                <strong>背诵检测</strong>
            </RouterLink>

            <RouterLink class="entry" to="/overall-test">
                <strong>模拟测试</strong>
            </RouterLink>
        </div>
    </main>
</template>

<style scoped>
/* HomeView.vue */
:global(.app:has(.home)) {
    display: flex;
    flex-direction: column;
    min-height: 100vh;
    min-height: 100dvh;
}

:global(.app:has(.home) > .app-header) {
    flex-shrink: 0;
}

.home {
    flex: 1;
    width: 100%;
    max-width: 860px;
    margin: 0 auto;
    padding: 56px 20px;
    text-align: center;  
}

/* 只在 HomeView 挂载时显示背景 */
.home::before {
    content: '';
    position: fixed;
    inset: 0;
    z-index: -1;
    pointer-events: none;
    background-position: center;
    background-size: cover;
    background-repeat: no-repeat;
    background-image: url('/asset/bg-mobile.webp');
}

.entries {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
    margin-top: 36px;
}

.entry {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 28px 20px;
    border: 1px solid #e5e7eb;
    border-radius: 20px;
    color: #222;
    text-decoration: none;
    /*毛玻璃*/
    background: rgba(255, 255, 255, .7);
    -webkit-backdrop-filter: blur(5px);
    backdrop-filter: blur(5px);
}

.entry:hover {
    border-color: rgb(27, 67, 50);
    color: rgb(27, 67, 50);
}

.entry strong {
    font-size: 20px;
}

@media (max-width: 768px) {
    .home {
        display: flex;
        flex-direction: column;
    }
    .entries {
        grid-template-columns: 1fr;
        margin-top: auto;
        padding-top: 36px;
    }
}

@media (min-width: 768px) {
    .home::before {
        background-image: url('/asset/bg-desktop.webp');
    }
}
</style>