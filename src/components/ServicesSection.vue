<template>
  <section class="services-section">
    <h2 class="section-title">НАШИ УСЛУГИ</h2>
    <div class="grid">
      <ServiceCard
          v-for="s in services"
          :key="s.title"
          :title="s.title"
          :description="s.description"
          :link="s.link"
          :icon-src="s.iconSrc"
      />
    </div>
  </section>
</template>

<script setup>
import ServiceCard from './ServiceCard.vue';

const services = [
  {
    title: 'Разработка и программирование',
    description: 'Создание эксклюзивных сайтов любой сложности, интеграция модулей, удобные системы управления.',
    iconSrc: '/src/assets/icons/code.png',
    link: '/service/development'
  },
  {
    title: 'Комплексное продвижение (SEO & SMM)',
    description: 'Вывод сайта в топ поисковиков, привлечение живой аудитории из соцсетей, контент-маркетинг.',
    iconSrc: '/src/assets/icons/chart.png',  // замените на реальный путь
    link: '/seo'
  },
  {
    title: 'Контекстная и таргетированная реклама',
    description: 'Быстрый запуск целевого трафика, настройка Директа, карт и товарных площадок для мгновенных заявок.',
    iconSrc: '/src/assets/icons/megaphone.png',
    link: '/ads'
  }
];
</script>

<style scoped>
.services-section { padding: 60px 20px; max-width: 1200px; margin: 0 auto; }
.section-title { text-align: center; color: #a62b3e; margin-bottom: 40px;font-family: 'Arial', Arial, sans-serif; font-size: 48px; }
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

@media (max-width: 1024px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
  .section-title {
    font-size: 36px;
  }
}

@media (max-width: 600px) {
  .grid {
    grid-template-columns: 1fr; /* Одна карточка во всю ширину */
    gap: 20px;
  }
  .section-title {
    font-size: 28px;
    margin-bottom: 30px;
  }
  .services-section {
    padding: 40px 15px;
  }
}

</style>