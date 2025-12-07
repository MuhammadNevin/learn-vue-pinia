// Store
// Buat State untuk TodoList di Store

import { defineStore } from 'pinia'
import { ref, computed, reactive } from 'vue'

let idCounter = 1;

export const useTodoList = defineStore('todoList', () => {
    const todos = reactive([])

    // Add Action add, get, remove, update todo items
    function addTodo(item) {
        todos.push({
            id: idCounter++,
            text: item,
            completed: false
        })
    }

    function getTodos(id ) {
        return todos.find(todo => todo.id === id)
    }

    function removeTodo(id) {
        const index = todos.findIndex(todo => todo.id === id)
        if (index !== -1) {
            todos.splice(index, 1)
        }
    }

    function updateTodo(id, newText) {
        const index = todos.findIndex(todo => todo.id === id)
        if (index !== -1) {
            todos[index].text = newText
        }
    }

    return { todos, addTodo, getTodos, removeTodo, updateTodo }
});