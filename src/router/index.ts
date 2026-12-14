import { createRouter, createWebHistory } from 'vue-router'
import ReadingView from '../views/ReadingView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/read/qinghua-wangguantang-jinianming',
    },
    {
      path: '/read/:id',
      name: 'reading',
      component: ReadingView,
      props: true,
    },
  ],
})

export default router