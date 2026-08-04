<template>
  <AppHeader/>
  <div class="portfolio-page">
    <div class="container">

      <header class="portfolio-hero reveal reveal-up">
        <div class="badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <rect x="2" y="2" width="20" height="20" rx="2"/>
            <line x1="8" y1="2" x2="8" y2="22"/>
            <line x1="16" y1="2" x2="16" y2="22"/>
            <line x1="2" y1="8" x2="22" y2="8"/>
            <line x1="2" y1="16" x2="22" y2="16"/>
          </svg>
          Портфолио
        </div>
        <h1 class="gradient-text">Наши работы</h1>
        <p class="lead">Более 2000 реализованных проектов. Мы создаём сайты и приложения, которые приносят прибыль и меняют рынок.</p>
      </header>

      <div class="portfolio-layout">
        <aside class="sidebar reveal reveal-left">
          <div class="sidebar-header">
            <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
              <line x1="4" y1="6" x2="20" y2="6"/>
              <line x1="4" y1="12" x2="20" y2="12"/>
              <line x1="4" y1="18" x2="20" y2="18"/>
            </svg>
            <h2 class="sidebar-title">Категории</h2>
          </div>
          <nav class="sidebar-nav">
            <button
                v-for="cat in categories"
                :key="cat"
                @click="activeCategory = cat"
                :class="['category-btn', { active: activeCategory === cat }]"
            >
              <span class="btn-indicator"></span>
              <span class="btn-text">{{ cat }}</span>
              <span class="btn-count">{{ getCount(cat) }}</span>
            </button>
          </nav>
        </aside>

        <main class="content">
          <div class="content-header reveal reveal-up">
            <div class="header-left">
              <h1 class="category-header">{{ activeCategory }}</h1>
              <span class="work-count">{{ filteredWorks.length }} {{ filteredWorks.length === 1 ? 'проект' : 'проекта' }}</span>
            </div>
            <div class="header-controls">
              <button class="view-btn" @click="viewMode = 'grid'" :class="{ active: viewMode === 'grid' }">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="3" y="3" width="7" height="7"/>
                  <rect x="14" y="3" width="7" height="7"/>
                  <rect x="14" y="14" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/>
                </svg>
              </button>
              <button class="view-btn" @click="viewMode = 'list'" :class="{ active: viewMode === 'list' }">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              </button>
            </div>
          </div>

          <div :class="['grid', viewMode === 'list' ? 'list-view' : '']">
            <div
                v-for="(work, index) in filteredWorks"
                :key="work.id"
                class="work-card"
                :style="{ animationDelay: (index * 0.1) + 's' }"
            >
              <div class="image-wrapper">
                <img :src="getImageUrl(work.image)" :alt="work.title" class="work-image" />
                <div class="overlay">
                  <div class="overlay-content">
                    <a :href="work.url" target="_blank" class="btn-visit">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6"/>
                        <polyline points="15 3 21 3 21 9"/>
                        <line x1="10" y1="14" x2="21" y2="3"/>
                      </svg>
                      Посмотреть
                    </a>
                    <button class="btn-details" @click="openModal(work)">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="8" x2="12" y2="16"/>
                        <line x1="8" y1="12" x2="16" y2="12"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
              <div class="card-info">
                <h3>{{ work.title }}</h3>
                <span class="category-tag">{{ work.category }}</span>
                <p class="work-desc">{{ work.description }}</p>
              </div>
            </div>
          </div>
        </main>
      </div>

    </div>
  </div>
  <ContactSection/>
  <AppFooter/>

  <div v-if="selectedWork" class="modal-overlay" @click.self="selectedWork = null">
    <div class="modal-content">
      <button class="modal-close" @click="selectedWork = null">×</button>
      <div class="modal-image">
        <img :src="getImageUrl(selectedWork.image)" :alt="selectedWork.title" class="work-image large" />
      </div>
      <div class="modal-info">
        <h2>{{ selectedWork.title }}</h2>
        <span class="modal-category">{{ selectedWork.category }}</span>
        <p>{{ selectedWork.description }}</p>
        <a :href="selectedWork.url" target="_blank" class="modal-link">Перейти на сайт</a>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
import ContactSection from "@/components/ContactSection.vue";

const categories = [
  'Эксклюзивные сайты',
  'Продающие лендинги',
  'Сайты витрины',
  'Интернет-магазины',
  'Сайты по шаблону',
  'Конфигураторы / Калькуляторы'
];

const activeCategory = ref(categories[0]);
const selectedWork = ref(null);
const viewMode = ref('grid');

const works = ref([]);

// Функция для получения правильного пути к изображению
const getImageUrl = (imageName) => {
  return new URL(`../assets/images/${imageName}`, import.meta.url).href;
};

const generateWorks = () => {
  const data = {
    'Эксклюзивные сайты': [
      { title: 'Побережье', desc: 'Банный комплекс с уникальными программами парения', url: 'https://bereg-nn.ru/', image: 'p1.png' },
      { title: 'Реклама на транспорте', desc: 'Сайт для размещения рекламы на транспорте', url: 'https://reklamanatransport.ru/', image: 'p2.png' },
      { title: 'Картина Салон', desc: 'Салон картин и художественных изделий', url: 'https://kartinasalon.ru/', image: 'p3.png' },
      { title: 'Аква-Он', desc: 'Аква-зона и бассейны', url: 'https://akva-on.ru/', image: 'p4.png' },
      { title: 'Ганзанн', desc: 'Производство и продажа кузовных запчастей', url: 'https://ganzann.ru/', image: 'p5.png' }
    ],
    'Продающие лендинги': [
      { title: 'Канлех', desc: 'Продающий лендинг для услуги', url: 'https://kanleh.ru/', image: 'p6.png' },
      { title: 'Ванильный берег', desc: 'Лендинг для туристического направления', url: 'https://vanilbereg.ru/', image: 'p7.png' },
      { title: 'ТПБ НН', desc: 'Продающий лендинг для бизнеса', url: 'https://tpbnn.ru/', image: 'p8.png' },
      { title: 'Кафе Облака', desc: 'Лендинг для кафе и ресторана', url: 'https://cafeoblaka-nn.ru/', image: 'p9.png' },
      { title: 'Атлант-Арм', desc: 'Лендинг для охранного предприятия', url: 'https://atlant-arm.ru/', image: 'p10.png' }
    ],
    'Сайты витрины': [
      { title: 'Дом Сад НН', desc: 'Сайт-витрина товаров для дома и сада', url: 'https://dom-sad-nn.ru/', image: 'p11.png' },
      { title: 'РусАрм ДЗ', desc: 'Витрина военной продукции', url: 'https://rusarm-dz.ru/', image: 'p12.png' },
      { title: 'Дома бани 52', desc: 'Сайт-витрина бань и саун', url: 'https://domabani52.ru/', image: 'p13.png' },
      { title: 'Садочек 52', desc: 'Витрина садовых товаров', url: 'https://sadok52.ru/', image: 'p14.png' },
      { title: 'Минерал-НН', desc: 'Сайт-витрина минеральных удобрений', url: 'https://xn--80aaf8aimu8c8c.xn--p1ai/', image: 'p15.png' }
    ],
    'Интернет-магазины': [
      { title: 'Арт-Строй НН', desc: 'Интернет-магазин строительных материалов', url: 'https://art-stroy-nn.ru/', image: 'p16.png' },
      { title: 'АКМ 52', desc: 'Интернет-магазин комплектующих', url: 'https://akm-52.ru/', image: 'p17.png' },
      { title: 'АрмаМаркет', desc: 'Интернет-магазин арматуры', url: 'https://armamarket.ru/', image: 'p18.png' },
      { title: 'Аниол-Трейд', desc: 'Интернет-магазин продуктов и товаров', url: 'https://aniol-trade.ru/', image: 'p19.png' },
      { title: 'Триада Импэкс 52', desc: 'Интернет-магазин оборудования', url: 'https://triadaimpex52.ru/', image: 'p20.png' }
    ],
    'Сайты по шаблону': [
      { title: 'РуХим-НН', desc: 'Сайт по шаблону для химической компании', url: 'https://rushim-nn.ru/', image: 'p21.png' },
      { title: 'Сталь и Древесина', desc: 'Сайт по шаблону для производства', url: 'https://steelandwood-nn.ru/', image: 'p22.png' },
      { title: 'ГлавК НН', desc: 'Корпоративный сайт по шаблону', url: 'https://glavk-nn.ru/', image: 'p23.png' },
      { title: 'Вездеход 52', desc: 'Сайт по шаблону для магазина вездеходов', url: 'https://vezdehod52.ru/', image: 'p24.png' },
      { title: '52 Салон', desc: 'Сайт-визитка по шаблону', url: 'https://52salon.ru/', image: 'p25.png' }
    ],
    'Конфигураторы / Калькуляторы': [
      { title: 'Стальные системы', desc: 'Конфигуратор стальных конструкций', url: 'https://steelsystems.ru/', image: 'p26.png' },
      { title: 'Кварцевые камни', desc: 'Калькулятор для подбора кварцевого камня', url: 'https://quartzstones.ru/', image: 'p27.png' }
    ]
  };

  let id = 1;
  categories.forEach(cat => {
    const items = data[cat] || [{ title: `Проект ${cat}`, desc: 'Современное решение для бизнеса', url: '#', image: 'placeholder.png' }];
    items.forEach(item => {
      works.value.push({
        id: id++,
        title: item.title,
        category: cat,
        description: item.desc,
        url: item.url,
        image: item.image
      });
    });
  });
};

generateWorks();

const filteredWorks = computed(() => {
  return works.value.filter(w => w.category === activeCategory.value);
});

const getCount = (category) => {
  return works.value.filter(w => w.category === category).length;
};

const openModal = (work) => {
  selectedWork.value = work;
};

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
</script>

<style scoped>
.portfolio-page {
  padding: 120px 20px;
  overflow-x: hidden;
}
.container {
  max-width: 1400px;
  margin: 0 auto;
}

/* Стили для анимации при скролле */
.reveal {
  transition: all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.reveal-up { transform: translateY(60px); }
.reveal-left { transform: translateX(-60px); }
.reveal.is-visible {
  opacity: 1 !important;
  transform: translate(0);
}

/* Анимация для карточек при появлении */
.work-card {
  opacity: 0;
  animation: fadeInUp 0.6s ease forwards;
  background: #ffffff;
  border-radius: 25px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
  border: 1px solid rgba(166, 43, 62, 0.06);
  transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}

.work-card:hover {
  transform: translateY(-12px);
  box-shadow: 0 30px 60px rgba(166, 43, 62, 0.08);
  border-color: rgba(166, 43, 62, 0.12);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Стили для изображений */
.work-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}
.work-card:hover .work-image {
  transform: scale(1.05);
}
.work-image.large {
  height: 300px;
  border-radius: 20px;
}

/* Остальные стили */
.portfolio-hero {
  text-align: center;
  margin-bottom: 80px;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: rgba(166, 43, 62, 0.08);
  color: #A62B3E;
  padding: 10px 28px;
  border-radius: 60px;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 1.5px;
  margin-bottom: 25px;
  border: 1px solid rgba(166, 43, 62, 0.1);
}
.badge svg {
  width: 22px;
  height: 22px;
}
.gradient-text {
  font-size: 4.5rem;
  font-weight: 900;
  margin-bottom: 25px;
  letter-spacing: -3px;
  background: linear-gradient(135deg, #A62B3E 0%, #d8455e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.lead {
  font-size: 1.3rem;
  color: #555;
  max-width: 700px;
  margin: 0 auto;
  line-height: 1.8;
}

.portfolio-layout {
  display: flex;
  gap: 50px;
  align-items: flex-start;
}

.sidebar {
  width: 290px;
  flex-shrink: 0;
  background: #ffffff;
  border-radius: 30px;
  padding: 30px 20px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
  border: 1px solid rgba(166, 43, 62, 0.06);
  position: sticky;
  top: 100px;
}
.sidebar-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 25px;
  padding-bottom: 15px;
  border-bottom: 2px solid rgba(166, 43, 62, 0.06);
}
.sidebar-header svg {
  width: 24px;
  height: 24px;
  stroke: #A62B3E;
}
.sidebar-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
}
.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.category-btn {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  background: transparent;
  border: none;
  border-radius: 14px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  font-weight: 500;
  font-size: 0.95rem;
  color: #666;
  position: relative;
  width: 100%;
  text-align: left;
}
.category-btn .btn-indicator {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #ddd;
  transition: all 0.3s ease;
  flex-shrink: 0;
}
.category-btn .btn-text {
  flex: 1;
}
.category-btn .btn-count {
  font-size: 0.75rem;
  color: #999;
  background: #f5f5f5;
  padding: 2px 10px;
  border-radius: 20px;
  font-weight: 600;
  transition: all 0.3s ease;
}
.category-btn:hover {
  background: rgba(166, 43, 62, 0.04);
  color: #1a1a1a;
}
.category-btn:hover .btn-indicator {
  background: #A62B3E;
}
.category-btn:hover .btn-count {
  background: rgba(166, 43, 62, 0.08);
}
.category-btn.active {
  background: rgba(166, 43, 62, 0.08);
  color: #A62B3E;
  font-weight: 600;
}
.category-btn.active .btn-indicator {
  width: 8px;
  height: 8px;
  background: #A62B3E;
}
.category-btn.active .btn-count {
  background: #A62B3E;
  color: #fff;
}

.content {
  flex: 1;
  min-width: 0;
}
.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  padding-bottom: 15px;
  border-bottom: 2px solid rgba(166, 43, 62, 0.08);
}
.header-left {
  display: flex;
  align-items: center;
  gap: 20px;
}
.category-header {
  font-size: 2.5rem;
  font-weight: 800;
  color: #1a1a1a;
  margin: 0;
}
.work-count {
  font-size: 0.95rem;
  color: #888;
  background: #f5f5f5;
  padding: 6px 18px;
  border-radius: 30px;
  font-weight: 500;
}
.header-controls {
  display: flex;
  gap: 8px;
}
.view-btn {
  width: 40px;
  height: 40px;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
}
.view-btn svg {
  width: 20px;
  height: 20px;
  stroke: #bbb;
  transition: stroke 0.3s ease;
}
.view-btn.active {
  border-color: #A62B3E;
  background: rgba(166, 43, 62, 0.08);
}
.view-btn.active svg {
  stroke: #A62B3E;
}
.view-btn:not(.active):hover {
  border-color: #ccc;
  background: #f5f5f5;
}
.view-btn:not(.active):hover svg {
  stroke: #888;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(340px, 1fr));
  gap: 30px;
}
.grid.list-view {
  grid-template-columns: 1fr;
}
.grid.list-view .work-card {
  display: flex;
  flex-direction: row;
  align-items: center;
}
.grid.list-view .image-wrapper {
  height: 180px;
  width: 280px;
  flex-shrink: 0;
}
.grid.list-view .card-info {
  flex: 1;
}
@media (max-width: 600px) {
  .grid.list-view .work-card {
    flex-direction: column;
  }
  .grid.list-view .image-wrapper {
    width: 100%;
    height: 200px;
  }
}

.image-wrapper {
  height: 280px;
  overflow: hidden;
  position: relative;
  background: #f8f9fa;
}

.overlay {
  position: absolute;
  inset: 0;
  background: rgba(166, 43, 62, 0.85);
  display: flex;
  align-items: center;
  justify-content: center;
  opacity: 0;
  transition: all 0.4s ease;
  backdrop-filter: blur(4px);
}
.work-card:hover .overlay {
  opacity: 1;
}
.overlay-content {
  display: flex;
  gap: 15px;
  transform: translateY(30px);
  transition: transform 0.4s ease;
}
.work-card:hover .overlay-content {
  transform: translateY(0);
}

.btn-visit, .btn-details {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 12px 24px;
  border-radius: 50px;
  font-weight: 700;
  font-size: 0.95rem;
  transition: all 0.3s ease;
  border: none;
  cursor: pointer;
}
.btn-visit {
  background: #ffffff;
  color: #A62B3E;
  text-decoration: none;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}
.btn-visit svg {
  width: 18px;
  height: 18px;
}
.btn-visit:hover {
  transform: scale(1.05);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}
.btn-details {
  background: rgba(255,255,255,0.2);
  color: #fff;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.2);
}
.btn-details svg {
  width: 20px;
  height: 20px;
}
.btn-details:hover {
  background: rgba(255,255,255,0.3);
}

.card-info {
  padding: 22px 24px 26px;
}
.card-info h3 {
  font-size: 1.2rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 6px;
}
.category-tag {
  display: inline-block;
  font-size: 0.8rem;
  color: #A62B3E;
  font-weight: 600;
  background: rgba(166, 43, 62, 0.06);
  padding: 4px 14px;
  border-radius: 20px;
}
.work-desc {
  margin-top: 10px;
  font-size: 0.95rem;
  color: #777;
  line-height: 1.6;
}

.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.6);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: 20px;
}
.modal-content {
  background: #fff;
  border-radius: 30px;
  max-width: 800px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  position: relative;
  padding: 40px;
}
.modal-close {
  position: absolute;
  top: 20px;
  right: 25px;
  background: none;
  border: none;
  font-size: 2.5rem;
  color: #999;
  cursor: pointer;
  transition: color 0.3s ease;
}
.modal-close:hover {
  color: #A62B3E;
}
.modal-image {
  margin-bottom: 30px;
}
.modal-info h2 {
  font-size: 2rem;
  font-weight: 800;
  color: #1a1a1a;
  margin-bottom: 8px;
}
.modal-category {
  display: inline-block;
  font-size: 0.9rem;
  color: #A62B3E;
  font-weight: 600;
  background: rgba(166, 43, 62, 0.06);
  padding: 4px 16px;
  border-radius: 20px;
  margin-bottom: 15px;
}
.modal-info p {
  font-size: 1.05rem;
  color: #555;
  line-height: 1.8;
  margin-bottom: 20px;
}
.modal-link {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: #A62B3E;
  color: #fff;
  padding: 14px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 700;
  transition: all 0.3s ease;
}
.modal-link:hover {
  background: #d8455e;
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(166, 43, 62, 0.3);
}

@media (max-width: 1024px) {
  .portfolio-layout {
    flex-direction: column;
  }
  .sidebar {
    width: 100%;
    position: static;
    padding: 25px;
  }
  .sidebar-nav {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
    gap: 8px;
  }
}

@media (max-width: 768px) {
  .portfolio-page { padding: 80px 15px; }
  .gradient-text { font-size: 2.8rem; }
  .lead { font-size: 1.1rem; }
  .grid { grid-template-columns: 1fr; }
  .content-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  .category-header { font-size: 2rem; }
  .sidebar-nav {
    grid-template-columns: 1fr 1fr;
  }
  .modal-content { padding: 25px; }
  .work-image.large {
    height: 200px;
  }
}

@media (max-width: 480px) {
  .gradient-text { font-size: 2.2rem; }
  .badge { font-size: 0.75rem; padding: 6px 16px; }
  .sidebar-nav { grid-template-columns: 1fr; }
  .image-wrapper { height: 220px; }
  .overlay-content { flex-direction: column; }
}
</style>