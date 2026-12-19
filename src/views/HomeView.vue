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

        <footer class="home-footer">
            <RouterLink to="/favorites" class="home-favorite" aria-label="收藏夹" title="收藏夹">
                <span class="home-favorite__icon" aria-hidden="true"></span>
            </RouterLink>
        </footer>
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
    display: flex;
    flex-direction: column;
    flex: 1;
    width: 100%;
    max-width: 860px;
    margin: 0 auto;
    padding: 56px 20px;
    text-align: center;
}

.home-footer {
    display: flex;
    justify-content: center;
    margin-top: auto;
    padding-top: 48px;
}

.home-favorite {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 48px;
    height: 48px;
    border: 1px solid rgba(255, 255, 255, 0.7);
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.7);
    -webkit-backdrop-filter: blur(8px);
    backdrop-filter: blur(8px);
    box-shadow:
        inset 0 0 0 1px rgba(255, 255, 255, 0.45),
        0 6px 20px rgba(27, 67, 50, 0.12);
    color: rgb(27, 67, 50);
    text-decoration: none;
    transition:
        background-color 0.2s ease,
        box-shadow 0.2s ease,
        transform 0.2s ease;
}

.home-favorite:hover {
    background: rgba(255, 255, 255, 0.85);
    box-shadow:
        inset 0 0 0 1px rgba(255, 255, 255, 0.55),
        0 8px 24px rgba(27, 67, 50, 0.16);
    color: rgb(64, 145, 108);
    transform: translateY(-1px);
}

.home-favorite:focus-visible {
    outline: 2px solid rgb(27, 67, 50);
    outline-offset: 2px;
    border-radius: 50%;
}

.home-favorite__icon {
    display: block;
    width: 32px;
    height: 32px;
    background-color: currentColor;
    -webkit-mask: url('/star-circle-soft-shadow.svg') center / contain no-repeat;
    mask: url('/star-circle-soft-shadow.svg') center / contain no-repeat;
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

    .home-footer {
        margin-top: 24px;
        padding-top: 0;
    }
}

@media (min-width: 768px) {
    .home::before {
        background-image: url('/asset/bg-desktop.webp');
    }
}
</style>