import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../pages/Home.vue'
import TodoList from '../pages/TodoList.vue'
import IssueList from '../pages/IssueList.vue'
import TodosIssues from '../pages/TodosIssues.vue'

const routes = [
    {
        path: '/',
        name: 'home',
        component: HomeView
    },
    {
        path: '/todo-list',
        name: 'todo-list',
        component: TodoList
    },
    {
        path: '/issue-list',
        name: 'issue-list',
        component: IssueList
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
