import { createRouter, createWebHashHistory, type RouteRecordRaw } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ReadingView from '../views/ReadingView.vue'
import WorkListView from '../views/WorkListView.vue'
import TestView from '../views/TestView.vue'
import FavoritesView from '../views/FavoritesView.vue'

export const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
  },
  {
    path: '/read',
    name: 'work-list',
    component: WorkListView,
    props: { mode: 'read' },
  },
  {
    path: '/read/:id',
    name: 'reading',
    component: ReadingView,
    props: true,
  },
  {
    path: '/single-test',
    name: 'single-test-select',
    component: WorkListView,
    props: { mode: 'single-test' },
  },
  {
    path: '/single-test/:id',
    name: 'single-test-run',
    component: TestView,
    props: (route) => ({
      mode: 'single',
      id: String(route.params.id),
    }),
  },
  {
    path: '/overall-test',
    name: 'overall-test',
    component: TestView,
    props: { mode: 'overall' },
  },
  {
    path: '/favorites',
    name: 'favorites',
    component: FavoritesView,
  },
]

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes,
})

export default router
