<script setup>
import { useTodoList } from '../useTodoList';
import { useRouter } from 'vue-router';

const todos = useTodoList();

</script>

<template>
  <div class="list-todo-container">
    <h1>Todo List</h1>
    <RouterLink to="/todolist/Add" class="add-todo-button">Add Todo</RouterLink>
    <table class="todo-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Text</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="todo in todos.todos" :key="todo.id">
          <td>{{ todo.id }}</td>
          <td>{{ todo.text }}</td>
          <td>
            <!-- Use binding because  -->
            <RouterLink :to="{ name: 'todo-edit', params: { id: todo.id } }" class="update-button">Update</RouterLink> 
            <button @click="todos.removeTodo(todo.id)" class="delete-button">Delete</button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.list-todo-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  background-color: #f9f9f9;
  font-family: Arial, sans-serif;
}

.list-todo-container h1 {
  font-size: 2rem;
  color: #333;
  margin-bottom: 1rem;
}

.add-todo-button {
  padding: 0.5rem 1rem;
  font-size: 1rem;
  color: #fff;
  background-color: #28a745;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-decoration: none;
  margin-bottom: 1rem;
  transition: background-color 0.3s;
}

.add-todo-button:hover {
  background-color: #218838;
}

.todo-table {
  width: 100%;
  max-width: 600px;
  border-collapse: collapse;
  margin-top: 1rem;
}

.todo-table th,
.todo-table td {
  border: 1px solid #ccc;
  padding: 0.5rem;
  text-align: left;
}

.todo-table th {
  background-color: #f1f1f1;
}

.update-button {
  padding: 0.3rem 0.6rem;
  font-size: 0.9rem;
  color: #fff;
  background-color: #ffc107;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-decoration: none;
  transition: background-color 0.3s;
}

.update-button:hover {
  background-color: #e0a800;
}

.delete-button {
  padding: 0.3rem 0.6rem;
  font-size: 0.9rem;
  color: #fff;
  background-color: #ff4d4d;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.delete-button:hover {
  background-color: #cc0000;
}
</style>
