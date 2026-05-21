import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/homeview',
    },
    {
      path: '/homeview',
      component: () => import('../pages/HomeView.vue'),
    },
    {
      path: '/about',
      component: () => import('../pages/AboutPage.vue'),
    },
  ],
})

export default router
