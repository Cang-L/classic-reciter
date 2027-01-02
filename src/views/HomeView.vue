<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'

const showOverallOptions = ref(false)
const overallEntry = ref<HTMLElement | null>(null)

function closeOverallOptions(event: MouseEvent) {
    if (!showOverallOptions.value) return

    const target = event.target
    if (target instanceof Node && overallEntry.value?.contains(target)) return

    showOverallOptions.value = false
}

function closeOptionsOnEscape(event: KeyboardEvent) {
    if (event.key === 'Escape') {
        showOverallOptions.value = false
    }
}

onMounted(() => {
    document.addEventListener('click', closeOverallOptions)
    document.addEventListener('keydown', closeOptionsOnEscape)
})

onBeforeUnmount(() => {
    document.removeEventListener('click', closeOverallOptions)
    document.removeEventListener('keydown', closeOptionsOnEscape)
})
</script>

<template>
    <main class="home">
        <div class="entries">
            <RouterLink class="entry" to="/read">
                <strong>浏览原文</strong>
            </RouterLink>

            <RouterLink class="entry" to="/single-test">
                <strong>背诵检测</strong>
            </RouterLink>

            <div
                ref="overallEntry"
                class="entry entry-wrap"
                :class="{ 'entry-wrap--open': showOverallOptions }"
            >
                <button
                    type="button"
                    class="entry-toggle"
                    :aria-expanded="showOverallOptions"
                    :aria-controls="showOverallOptions ? 'overall-options' : undefined"
                    @click="showOverallOptions = !showOverallOptions"
                >
                    <strong>模拟测试</strong>
                    <span class="entry-toggle__chevron" aria-hidden="true"></span>
                </button>

                <div
                    v-if="showOverallOptions"
                    id="overall-options"
                    class="overall-options"
                    role="group"
                    aria-label="选择模拟测试方式"
                >
                    <RouterLink
                        to="/overall-worksheet"
                        class="overall-option"
                        aria-label="练习册模式"
                        title="练习册模式"
                    >
                        <span
                            class="overall-option__icon overall-option__icon--worksheet"
                            aria-hidden="true"
                        ></span>
                        <span class="overall-option__copy">
                            <span class="overall-option__label">练习册模式</span>
                            <span class="overall-option__desc">一次做完，备好纸笔~</span>
                        </span>
                    </RouterLink>

                    <RouterLink
                        to="/overall-test"
                        class="overall-option"
                        aria-label="模拟测试"
                        title="模拟测试"
                    >
                        <span
                            class="overall-option__icon overall-option__icon--monitor"
                            aria-hidden="true"
                        ></span>
                        <span class="overall-option__copy">
                            <span class="overall-option__label">模拟测试</span>
                            <span class="overall-option__desc">逐题作答，自动判分~</span>
                        </span>
                    </RouterLink>
                </div>
            </div>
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
    /* 毛玻璃 */
    background: rgba(255, 255, 255, 0.7);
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

/* 模拟测试：卡片本身使用 .entry，桌面弹出层和移动端展开都在它内部 */
.entry-wrap {
    position: relative;
    gap: 0;
    padding: 0;
}

.entry-wrap--open {
    border-color: rgb(27, 67, 50);
}

.entry-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
    padding: 28px 20px;
    border: 0;
    border-radius: inherit;
    background: transparent;
    color: inherit;
    font: inherit;
    cursor: pointer;
    box-sizing: border-box;
    transition: padding-bottom 0.18s ease;
}

.entry-toggle:focus-visible {
    outline: none;
}

/* 焦点框画在外层卡片上，展开时会自动包住选项 */
.entry-wrap:has(.entry-toggle:focus-visible) {
    outline: 2px solid rgb(27, 67, 50);
    outline-offset: 2px;
}

.entry-toggle__chevron {
    display: none;
    flex: 0 0 auto;
    width: 8px;
    height: 8px;
    margin-top: -4px;
    border-right: 2px solid currentColor;
    border-bottom: 2px solid currentColor;
    transform: rotate(45deg);
    transition: transform 0.18s ease;
}

/* 桌面端：两个圆形按钮浮在模拟测试卡片上方 */
.overall-options {
    position: absolute;
    left: 50%;
    bottom: calc(100% + 12px);
    z-index: 2;
    display: flex;
    gap: 12px;
    transform: translateX(-50%);
    animation: overall-options-in 0.18s ease-out;
}

.overall-option {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex: 0 0 48px;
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

.overall-option:hover {
    background: rgba(255, 255, 255, 0.85);
    box-shadow:
        inset 0 0 0 1px rgba(255, 255, 255, 0.55),
        0 8px 24px rgba(27, 67, 50, 0.16);
    color: rgb(64, 145, 108);
    transform: translateY(-1px);
}

.overall-option:focus-visible {
    outline: 2px solid rgb(27, 67, 50);
    outline-offset: 2px;
    border-radius: inherit;
}

.overall-option__icon {
    display: block;
    width: 32px;
    height: 32px;
    flex: 0 0 auto;
    background-color: currentColor;
    -webkit-mask-repeat: no-repeat;
    mask-repeat: no-repeat;
    -webkit-mask-position: center;
    mask-position: center;
    -webkit-mask-size: contain;
    mask-size: contain;
}

.overall-option__icon--worksheet {
    -webkit-mask-image: url('/notebook-pen.svg');
    mask-image: url('/notebook-pen.svg');
}

.overall-option__icon--monitor {
    -webkit-mask-image: url('/monitor-icon.svg');
    mask-image: url('/monitor-icon.svg');
}

.overall-option__copy {
    display: none;
}

@keyframes overall-options-in {
    from {
        opacity: 0;
        transform: translate(-50%, 6px);
    }
    to {
        opacity: 1;
        transform: translateX(-50%);
    }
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

    /* 手机端：箭头和卡片内展开的选项 */
    .entry-toggle__chevron {
        display: block;
    }

    .entry-wrap--open .entry-toggle {
        padding-bottom: 14px;
    }

    .entry-wrap--open .entry-toggle__chevron {
        transform: rotate(225deg);
    }

    .overall-options {
        position: relative;
        inset: auto;
        display: grid;
        gap: 10px;
        width: auto;
        padding: 4px 20px 20px;
        box-sizing: border-box;
        transform: none;
        animation-name: overall-options-in-mobile;
    }

    .overall-option {
        flex: none;
        justify-content: flex-start;
        gap: 12px;
        width: 100%;
        height: auto;
        padding: 12px 14px;
        box-sizing: border-box;
        border-color: rgba(27, 67, 50, 0.12);
        border-radius: 16px;
        background: rgba(255, 255, 255, 0.58);
        box-shadow:
            inset 0 0 0 1px rgba(255, 255, 255, 0.45),
            0 4px 14px rgba(27, 67, 50, 0.06);
    }

    .overall-option:hover {
        transform: none;
    }

    .overall-option__icon {
        width: 28px;
        height: 28px;
    }

    .overall-option__copy {
        display: flex;
        flex-direction: column;
        align-items: flex-start;
        gap: 2px;
        text-align: left;
    }

    .overall-option__label {
        font-size: 16px;
        font-weight: 700;
        line-height: 1.4;
    }

    .overall-option__desc {
        color: #5f7469;
        font-size: 12.5px;
        line-height: 1.4;
    }
}

@keyframes overall-options-in-mobile {
    from {
        opacity: 0;
        transform: translateY(-6px);
    }
    to {
        opacity: 1;
        transform: none;
    }
}

@media (min-width: 768px) {
    .home::before {
        background-image: url('/asset/bg-desktop.webp');
    }
}
</style>