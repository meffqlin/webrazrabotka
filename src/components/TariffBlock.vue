<template>
  <section class="tariffs-block">
    <h2 class="section-title">РЕШЕНИЕ ДЛЯ ВАС</h2>

    <div class="tariffs-container">
      <div v-for="(tariff, index) in tariffs" :key="index" class="tariff-card">
        <img :src="tariff.icon" class="card-icon" alt="icon" />
        <div class="content">
          <h3 class="tariff-name">{{ tariff.name }}</h3>
          <p class="tariff-desc">{{ tariff.desc }}</p>
          <button class="select-btn" @click="openLocalModal(tariff.type)">подробнее</button>
        </div>
      </div>
    </div>

    <ModalForm
        :is-open="isModalOpen"
        :type="activeType"
        @close="isModalOpen = false"
    />
  </section>
</template>

<script setup>
import { ref } from 'vue'
import ModalForm from './ModalForm.vue' // Убедись, что путь правильный
import rocketImg from '/src/assets/icons/rocket.png'
import starsImg from '/src/assets/icons/stars.png'

const isModalOpen = ref(false)
const activeType = ref('small')

const openLocalModal = (type) => {
  activeType.value = type
  isModalOpen.value = true
}

const tariffs = [
  { name: 'Предложения для малого и среднего бизнесов', desc: 'Быстрый старт, готовые интеграции и окупаемость от 1 месяца', type: 'small', icon: rocketImg },
  { name: 'Предложения для крупного бизнеса', desc: 'Индивидуальная разработка, Highload-системы, SLA и поддержка 24/7', type: 'large', icon: starsImg }
]
</script>

<style scoped>
/* Стили оставляем те же, что были выше */
.tariffs-block { padding: 80px 20px; max-width: 1100px; margin: 0 auto; font-family: Arial, sans-serif; position: relative; }
.section-title { text-align: center; color: #a62b3e; margin-bottom: 50px; font-size: 32px; }
.tariffs-container { display: flex; justify-content: center; gap: 30px; }
.tariff-card { background: white; border: 1px solid #a62b3e; padding: 30px; border-radius: 20px; width: 450px; position: relative; display: flex; flex-direction: column; overflow: hidden; }
.content { position: relative; z-index: 2; }
.card-icon { position: absolute; bottom: -20px; right: -20px; width: 250px; height: 300px; object-fit: contain; z-index: 1; opacity: 0.9; }
.tariff-name { color: #a62b3e; font-size: 22px; margin-bottom: 15px; width: 80%; }
.tariff-desc { color: #333; font-size: 15px; margin-bottom: 25px; line-height: 1.4; width: 70%; }
.select-btn { background: #a62b3e; color: white; border: none; padding: 12px 25px; border-radius: 8px; cursor: pointer; transition: all 0.3s ease; }
.select-btn:hover { transform: translateY(-3px); box-shadow: 0 5px 15px rgba(166, 43, 62, 0.3); }

@media (max-width: 900px) {
  .tariffs-container { flex-direction: column; align-items: center; }
  .tariff-card { width: 100%; max-width: 400px; }
}
</style>