<template>
  <div class="stat-item">
    <div class="stat-value">{{ displayValue }}+</div>
    <div class="stat-label">{{ label }}</div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const props = defineProps(['value', 'label'])
const displayValue = ref(0)

const animate = () => {
  let start = 0
  const duration = 2000 // 2 секунды
  const step = (timestamp) => {
    if (!start) start = timestamp
    const progress = timestamp - start
    const percentage = Math.min(progress / duration, 1)
    displayValue.value = Math.floor(percentage * props.value)
    if (progress < duration) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

onMounted(animate)
</script>

<style scoped>
.stat-item { text-align: center; color: #fff; font-family: sans-serif; }
.stat-value { font-size: 3rem; font-weight: bold; }
</style>