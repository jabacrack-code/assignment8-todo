import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/Home.vue'
import TodosIssues from '../pages/TodosIssues.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/todos-issues',
        name: 'todos-issues',
        component: TodosIssues
    }
]

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes
})

export default router
