<script setup>
import { useCounter } from '../store';

const counterStore = useCounter();

counterStore.$subscribe((mutation, state) => {
  console.log('Counter Store Mutation:', mutation);
  console.log('New State:', state);
});

counterStore.$onAction((action) => {
  console.log('Counter Store Action:', action);
});

function logDoubled() {
  console.log('Doubled value is:', counterStore.doubled);
}

</script>

<template>
<!-- Counter Page -->
    <div class="counter-container">
        <h1 class="counter-title">Counter: {{ counterStore.count }}</h1>
        <button class="counter-button" @click="counterStore.increment()">Increment</button>
        <button class="reset-button" @click="counterStore.reset()">Reset</button>
        <button class="doubled-button" @click="logDoubled">Double</button>
    </div>
</template>

<style scoped>
.counter-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  /* background-color: #f9f9f9; */
  font-family: Arial, sans-serif;
}

.counter-title {
  font-size: 2rem;
  color: #333;
  margin-bottom: 1rem;
}

.counter-button {
  padding: 0.5rem 1rem;
  font-size: 1rem;
  color: #fff;
  background-color: #007bff;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
}

.counter-button:hover {
  background-color: #0056b3;
}

.doubled-button {
  padding: 0.5rem 1rem;
  font-size: 1rem;
  color: #fff;
  background-color: #28a745;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s;
  margin-top: 0.5rem;
}
</style>