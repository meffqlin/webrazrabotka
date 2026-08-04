<template>
  <section class="services-block">
    <div class="tabs-container">
      <button
          v-for="(tab, index) in tabs"
          :key="index"
          :class="['tab-btn', { active: activeTab === index }]"
          @click="activeTab = index; expandedIndex = null"
      >
        {{ tab.name }}
      </button>
    </div>

    <div class="services-list">
      <div v-for="(service, sIndex) in tabs[activeTab].items" :key="sIndex" class="service-row">
        <div class="service-main">
          <div class="text-content">
            <h3 class="service-title">
              {{ service.title }}
              <span class="price" v-if="service.price">{{ service.price }}</span>
            </h3>
            <p class="service-desc">{{ service.desc }}</p>
          </div>
          <button class="more-btn" @click="toggleDetails(sIndex)">
            {{ expandedIndex === sIndex ? 'свернуть' : 'подробнее' }}
          </button>
        </div>

        <div v-if="expandedIndex === sIndex" class="portfolio-gallery">
          <div v-for="(img, i) in service.photos" :key="i" class="photo-item" @click="openModal(img)">
            <img :src="img" :alt="'Работа ' + (i + 1)" />
          </div>
        </div>
      </div>
    </div>

    <div v-if="currentModalImg" class="modal-overlay" @click="currentModalImg = null">
      <div class="modal-content" @click.stop>
        <img :src="currentModalImg" alt="Увеличенное фото" />
        <button class="close-btn" @click="currentModalImg = null">×</button>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const activeTab = ref(0)
const expandedIndex = ref(null)
const currentModalImg = ref(null)

const toggleDetails = (index) => {
  expandedIndex.value = (expandedIndex.value === index) ? null : index
}

const openModal = (img) => {
  currentModalImg.value = img
}

const tabs = [
  {
    name: 'разработка сайтов',
    items: [
      { title: 'Сайт по шаблону', desc: 'Оптимальное решение для быстрого старта с адаптивным дизайном. Мы подбираем лучшие современные шаблоны и кастомизируем их под ваш фирменный стиль, обеспечивая высокую скорость загрузки, полную адаптивность под мобильные устройства и базовую SEO-оптимизацию для успешного старта вашего бизнеса в интернете.', price: 'от 15000Р', photos: ['/src/assets/images/1.jpg', '/src/assets/images/2.jpg'] },
      { title: 'Эксклюзивный сайт', desc: 'Уникальный проект, разработанный с нуля под ваши бизнес-задачи. Включает в себя глубокую проработку UX/UI дизайна, создание индивидуальных анимаций и сложной архитектуры базы данных. Такой сайт выделяет вас среди конкурентов, подчеркивает статус и обеспечивает максимальную конверсию посетителей в клиентов.', price: 'от 35000Р', photos: ['/src/assets/images/3.jpg', '/src/assets/images/4.jpg'] },
      { title: 'Landing page', desc: 'Одностраничный сайт с высоким коэффициентом конверсии. Мы проектируем структуру так, чтобы провести пользователя по пути от интереса до покупки. Используем продающие блоки, триггеры доверия, формы захвата контактов и интеграцию с CRM-системами, что критически важно для эффективного запуска рекламы.', price: 'от 20000Р', photos: ['/src/assets/images/5.jpg', '/src/assets/images/9.jpg'] },
      { title: 'Интернет-магазин', desc: 'Полноценная e-commerce площадка с личным кабинетом пользователя, системой фильтрации товаров, интеграцией платежных систем, служб доставки и складского учета. Мы создаем удобную витрину, которая делает процесс покупки максимально простым, быстрым и безопасным, стимулируя повторные продажи.', price: 'от 40000Р', photos: ['/src/assets/images/6.jpg', '/src/assets/images/7.jpg'] },
      { title: 'Редизайн сайта', desc: 'Глубокая модернизация устаревшего ресурса. Мы анализируем слабые стороны текущего дизайна, перерабатываем структуру навигации для улучшения юзабилити, внедряем современный стиль и оптимизируем техническую часть. Это позволяет значительно повысить время пребывания пользователей на сайте и улучшить позиции в поисковой выдаче.', price: 'от 25000Р', photos: ['/src/assets/images/8.jpg'] }
    ]
  },
  {
    name: 'маркетинг',
    items: [
      { title: 'SEO-продвижение', desc: 'Комплексный вывод вашего сайта в ТОП выдачи Яндекс и Google. Мы проводим глубокий технический аудит, исправляем ошибки индексации, работаем над семантическим ядром и улучшаем поведенческие факторы. Результатом становится стабильный поток органического трафика, который значительно дешевле платной рекламы в долгосрочной перспективе.', price: 'от 10000Р', photos: ['/src/assets/images/10.jpg'] },
      { title: 'Контекстная реклама', desc: 'Настройка высокоэффективных кампаний в Яндекс.Директ. Мы тщательно отбираем ключевые слова, пишем тексты объявлений, настраиваем таргетинг на целевую аудиторию и ежедневно работаем со ставками. Такой подход гарантирует получение горячих лидов по минимально возможной стоимости уже в первые дни после запуска.', price: 'от 15000Р', photos: ['/src/assets/images/13.jpg', '/src/assets/images/14.jpg'] },
      { title: 'SMM-сопровождение', desc: 'Профессиональное ведение ваших аккаунтов в социальных сетях. Мы разрабатываем уникальный контент-план, создаем эстетичный визуальный стиль, пишем вовлекающие тексты и работаем с комментариями. Это помогает сформировать лояльное сообщество вокруг вашего бренда и поддерживать стабильный интерес к вашим услугам.', price: 'от 12000Р', photos: [] }
    ]
  },
  {
    name: 'поддержка',
    items: [
      { title: 'Хостинг и домен', desc: 'Мы предлагаем размещение на скоростных серверах с гарантией аптайма 99.9%. В услугу входит регистрация и своевременное продление доменных имен, настройка SSL-сертификатов для защиты данных пользователей, а также управление корпоративной почтой, что гарантирует стабильность и профессиональный вид вашего бизнеса в интернете.', price: 'от 2000Р', photos: [] },
      { title: 'Техническая поддержка', desc: 'Оперативное реагирование на любые технические сбои. Мы проводим регулярное резервное копирование данных, следим за актуальностью всех модулей системы управления сайтом, защищаем ресурс от вредоносного ПО и DDoS-атак, обеспечивая бесперебойную работу вашего интернет-проекта 24/7.', price: 'от 5000Р', photos: [] }
    ]
  },
  {
    name: 'дополнительно',
    items: [
      { title: 'Настройка CRM', desc: 'Внедрение и настройка системы управления отношениями с клиентами. Мы интегрируем CRM с вашим сайтом, телефонией и почтовыми сервисами, настраиваем воронку продаж. Это позволяет автоматизировать обработку заявок, хранить историю общения с каждым клиентом и видеть детальную статистику эффективности работы ваших менеджеров.', price: 'от 20000Р', photos: [] },
      { title: 'Дизайн баннеров', desc: 'Создание профессиональных графических материалов под любые задачи. От статичных объявлений для социальных сетей до сложных анимированных баннеров для рекламных сетей. Мы соблюдаем айдентику вашего бренда, используя психологию цвета и типографику для достижения максимального показателя кликабельности (CTR).', price: 'от 1000Р', photos: ['/src/assets/images/23.jpg', '/src/assets/images/24.jpg'] }
    ]
  }
]
</script>

<style scoped>
.services-block { margin-top: 100px; font-family: 'Arial', sans-serif; max-width: 1000px; margin: 100px auto 0; padding: 0 20px; }
.tabs-container { display: flex; justify-content: space-between; gap: 10px; margin-bottom: 40px; border-bottom: 1px solid #ccc; flex-wrap: wrap; }
.tab-btn { background: none; border: none; font-size: 18px; padding-bottom: 10px; cursor: pointer; text-transform: lowercase; }
.tab-btn.active { color: #a62b3e; border-bottom: 3px solid #a62b3e; font-weight: bold; }
.service-row { border-bottom: 1px solid #eee; padding: 30px 0; }
.service-main { display: flex; justify-content: space-between; align-items: flex-start; gap: 20px; }
.service-title { color: #a62b3e; font-size: 22px; margin: 0 0 10px 0; }
.price { color: #000; font-size: 18px; font-weight: bold; margin-left: 10px; }
.service-desc { color: #666; font-size: 14px; line-height: 1.6; margin: 0; }
.more-btn { background: #a62b3e; color: white; border: none; padding: 10px 20px; border-radius: 4px; cursor: pointer; white-space: nowrap; }

.portfolio-gallery { display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px; margin-top: 20px; padding: 15px; background: #fdfdfd; border: 1px solid #eee; border-radius: 10px; }
.photo-item img { width: 100%; height: 200px; object-fit: cover; border-radius: 8px; cursor: pointer; }

@media (max-width: 768px) {
  .service-main { flex-direction: column; gap: 15px; }
  .tabs-container { justify-content: center; gap: 20px; }
  .portfolio-gallery { grid-template-columns: 1fr; }
}

.modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0, 0, 0, 0.8); display: flex; align-items: center; justify-content: center; z-index: 1000; cursor: pointer; }
.modal-content { position: relative; max-width: 90%; max-height: 90%; }
.modal-content img { max-width: 100%; max-height: 90vh; border-radius: 8px; }
.close-btn { position: absolute; top: -40px; right: 0; background: none; border: none; color: white; font-size: 40px; cursor: pointer; }
</style>