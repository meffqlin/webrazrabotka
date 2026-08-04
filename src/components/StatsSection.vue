<template>
  <section class="stats-section">
    <div class="stats-container">
      <h2 class="section-title">МЫ В ЦИФРАХ</h2>
      <div class="stats-grid">
        <div v-for="stat in stats" :key="stat.label" class="stat-item">
          <div class="stat-value">{{ stat.current }}+</div>
          <div class="stat-label">{{ stat.label }}</div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const stats = ref([
  { target: 16, current: 0, label: 'лет на рынке' },
  { target: 1000, current: 0, label: 'сайтов на поддержке' },
  { target: 2000, current: 0, label: 'рекламных компаний' },
  { target: 2500, current: 0, label: 'созданных сайтов' }
]);

const animate = () => {
  stats.value.forEach(stat => {
    let start = 0;
    const duration = 2000;
    const step = (timestamp) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      stat.current = Math.floor(progress * stat.target);
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
};

onMounted(animate);
</script>

<style scoped>
.stats-section {
  padding: 100px 20px;;
  color: #A92137;
  font-family: Arial, sans-serif;
}

.stats-container { max-width: 1200px; margin: 0 auto; }
.section-title { text-align: center; font-size: 48px; margin-bottom: 60px; }
.stats-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 30px; }
.stat-item { text-align: center; }
.stat-value { font-size: 48px; font-weight: 900; }
.stat-label { font-size: 18px; margin-top: 10px; opacity: 0.9; color: black}

@media (max-width: 992px) {
  .stats-grid { grid-template-columns: repeat(2, 1fr); }
}
</style>