<!-- AddTodo -->

<script setup>
import { ref } from 'vue';
import { useTodoList } from '../useTodoList';
import { useRouter } from 'vue-router';

// Your script content here

const text = ref('');
const todos = useTodoList();
const router = useRouter();

function addTodo() {
  if (text.value.trim() === '') return;

  todos.addTodo(text.value);
  text.value = '';
  router.push('/todolist');
}

</script>

<template>
<div class="add-todo-container">
    <h1>Add Todo</h1>
    <form @submit.prevent="addTodo" class="add-todo-form">
        <input
            v-model="text"
            type="text"
            placeholder="Enter a new todo"
            class="add-todo-input"
        />
        <button type="submit" class="add-todo-button">Add</button>
    </form>
</div>
</template>

<style scoped>
.add-todo-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin-top: 20px;
}

.add-todo-form {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
    max-width: 400px;
}

.add-todo-input {
    padding: 10px;
    font-size: 16px;
    border: 1px solid #ccc;
    border-radius: 4px;
    width: 100%;
}

.add-todo-button {
    padding: 10px;
    font-size: 16px;
    color: #fff;
    background-color: #007bff;
    border: none;
    border-radius: 4px;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.add-todo-button:hover {
    background-color: #0056b3;
}
</style>