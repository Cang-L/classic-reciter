<template>
    <main class="home">
        <h1>大学语文背诵篇目</h1>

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
.home {
    max-width: 860px;
    margin: 0 auto;
    padding: 56px 20px;
    text-align: center;
}

.home h1 {
    margin: 0;
    font-size: 32px;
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
    border-radius: 10px;
    background: #fff;
    color: #222;
    text-decoration: none;
}

.entry:hover {
    border-color: #1677ff;
    color: #1677ff;
}

.entry strong {
    font-size: 20px;
}

@media (max-width: 640px) {
    .entries {
        grid-template-columns: 1fr;
    }
}
</style>