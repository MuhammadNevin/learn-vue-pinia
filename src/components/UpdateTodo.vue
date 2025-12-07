<!-- UpdateTodo -->

<script setup>
import { ref } from 'vue';
import { useTodoList } from '../useTodoList';
import { useRouter } from 'vue-router';

const todos = useTodoList();
const router = useRouter();
const {id} = defineProps(['id']);
const selectedTodo = todos.getTodos(Number(id));
const updatedText = ref(selectedTodo ? selectedTodo.text : '');

function updateTodo() {
  if (updatedText.value.trim() === '') return;

  todos.updateTodo(selectedTodo.id, updatedText.value);
  router.push('/todolist');
}

</script>

<template>
  <div class="update-todo-container">
    <h1>Update Todo</h1>
    <form @submit.prevent="updateTodo" class="update-todo-form">
      <input
        v-model="updatedText"
        type="text"
        placeholder="Update your todo"
        class="update-todo-input"
      />
      <button type="submit" class="update-todo-button">Update</button>
    </form>
  </div>
</template>

<style scoped>
.update-todo-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background-color: #f9f9f9;
  font-family: Arial, sans-serif;
}

.update-todo-form {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  align-items: center;
}

.update-todo-input {
  padding: 0.5rem;
  font-size: 1rem;
  border: 1px solid #ccc;
  border-radius: 5px;
  width: 300px;
}

.update-todo-button {
  padding: 0.5rem 1rem;
  font-size: 1rem;
  color: #fff;
  background-color: #007bff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.update-todo-button:hover {
  background-color: #0056b3;
}
</style>