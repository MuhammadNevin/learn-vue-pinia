// Store
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCounter = defineStore('counter', () => {
    const count = ref(0)

    function increment() {
        count.value++
    }

    function reset() {
        count.value = 0
    }

    const doubled = computed(() => {
        console.log('Calculating doubled value')
        return count.value * 2
    })

    return { count, increment, reset, doubled }
});