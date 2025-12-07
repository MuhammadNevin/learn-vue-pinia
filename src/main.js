import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import { createPinia } from 'pinia'
import { createRouter } from 'vue-router'
import { createWebHistory } from 'vue-router'

const Counter = () => import('./components/Counter.vue')
const MultipleCounter = () => import('./components/MultipleCounter.vue')
const ListTodo = () => import('./components/ListTodo.vue')
const AddTodo = () => import('./components/AddTodo.vue')
const updateTodo = () => import('./components/UpdateTodo.vue')

const pinia = createPinia()


const router = createRouter({
  history: createWebHistory(),
  routes: [
{
    path: '/counter',
    component: MultipleCounter
},
{
    path:'/multiple',
    component: MultipleCounter
},
// Todo List Routes
{
    path: '/todolist',
    children: [
        {
            path: '',
            name: 'todo-list',
            component: ListTodo
        },
        {
            path: 'add',
            name: 'todo-add',
            component: AddTodo
        },
        {
            path: ':id/edit',
            name: 'todo-edit',
            component: updateTodo,
            props: true
        }
    ]
}
]
})

createApp(App).use(pinia).use(router).mount('#app')

