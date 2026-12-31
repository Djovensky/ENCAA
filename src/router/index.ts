import { type RouteRecordRaw, createWebHistory, createRouter } from "vue-router";
import HomeView from '../views/HomeView.vue'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/creer-ma-barre',
    name: 'barmaker',
    // Lazy-loaded: generates a separate chunk for this route when visited
    component: () => import('../views/BarMakerView.vue')
  },
  {
    path: '/recettes',
    name: 'recipes',
    // Lazy-loaded: generates a separate chunk for this route when visited
    component: () => import('../views/RecipesView.vue')
  },
  {
    path: '/a-propos',
    name: 'about',
    // Lazy-loaded: generates a separate chunk for this route when visited
    component: () => import('../views/AboutView.vue')
  },
]

const router = createRouter ({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

export default router