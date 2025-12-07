<script setup>
import Counter from './Counter.vue';
</script>

<template>
  <div class="multiple-counter-container">
    <Counter  />
    <Counter  />
    <Counter />
  </div>
</template>

<style scoped>
.multiple-counter-container {
  display: flex;
  flex-direction: column;
  /* gap: 1rem; */
  align-items: center;
  justify-content: center;
  height: 100vh;
  /* background-color: #eef2f3; */
}
</style>