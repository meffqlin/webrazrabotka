<template>
  <AppHeader/>
  <div class="calculator-container">
    <div class="calc-header reveal reveal-up">
      <div class="badge">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
          <rect x="2" y="2" width="20" height="20" rx="2"/>
          <line x1="8" y1="2" x2="8" y2="22"/>
          <line x1="16" y1="2" x2="16" y2="22"/>
          <line x1="2" y1="8" x2="22" y2="8"/>
          <line x1="2" y1="16" x2="22" y2="16"/>
        </svg>
        Калькулятор
      </div>
      <h1 class="gradient-text">Калькулятор стоимости</h1>
      <p class="lead">Выберите готовый стартер-пак или соберите индивидуальный набор услуг под свой проект.</p>
    </div>

    <!-- СТАРТЕР ПАКИ -->
    <section class="starter-packs reveal reveal-up">
      <h2 class="section-title">Стартер паки</h2>
      <p class="section-subtitle">Готовые решения для быстрого старта вашего проекта</p>
      <div class="packs-grid">
        <div
            v-for="pack in starterPacks"
            :key="pack.id"
            :class="['pack-card', { active: selectedPack && selectedPack.id === pack.id }]"
            @click="selectPack(pack)"
        >
          <div class="pack-icon">
            <svg v-if="pack.id === 'basic'" viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2"/>
              <polyline points="2 12 12 17 22 12"/>
              <polyline points="2 17 12 22 22 17"/>
            </svg>
            <svg v-else-if="pack.id === 'standard'" viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
              <circle cx="8" cy="10" r="1.5" fill="#A62B3E"/>
              <circle cx="12" cy="10" r="1.5" fill="#A62B3E"/>
              <circle cx="16" cy="10" r="1.5" fill="#A62B3E"/>
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h3 class="pack-name">{{ pack.name }}</h3>
          <p class="pack-desc">{{ pack.description }}</p>
          <div class="pack-services">
            <span v-for="service in pack.services" :key="service" class="pack-service">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
              {{ service }}
            </span>
          </div>
          <div class="pack-price">{{ pack.price.toLocaleString() }} ₽</div>
          <div class="pack-badge" v-if="pack.discount">Экономия {{ pack.discount }}%</div>
        </div>
      </div>
    </section>

    <div class="divider">
      <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="1.5">
        <line x1="5" y1="12" x2="19" y2="12"/>
        <polyline points="12 5 19 12 12 19"/>
      </svg>
      <span>Или соберите свой пакет</span>
      <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="1.5">
        <line x1="5" y1="12" x2="19" y2="12"/>
        <polyline points="12 5 19 12 12 19"/>
      </svg>
    </div>

    <!-- ИНДИВИДУАЛЬНЫЙ ВЫБОР -->
    <div class="calc-grid">
      <div v-for="(cat, index) in serviceCategories" :key="cat.title" class="category-block">
        <div class="category-header">
          <div class="category-icon">
            <svg v-if="index === 0" viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
              <polygon points="12 2 2 7 12 12 22 7 12 2"/>
              <polyline points="2 12 12 17 22 12"/>
              <polyline points="2 17 12 22 22 17"/>
            </svg>
            <svg v-else-if="index === 1" viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
              <circle cx="8" cy="10" r="1.5" fill="#A62B3E"/>
              <circle cx="12" cy="10" r="1.5" fill="#A62B3E"/>
              <circle cx="16" cy="10" r="1.5" fill="#A62B3E"/>
            </svg>
            <svg v-else viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
          </div>
          <h2 class="category-title">{{ cat.title }}</h2>
          <span class="category-count">{{ cat.items.length }} услуг</span>
        </div>
        <div class="items-grid">
          <button
              v-for="item in cat.items"
              :key="item.id"
              :class="['service-btn', { active: isSelected(item.id) }]"
              @click="toggleService(item)"
          >
            <span class="btn-text">{{ item.name }}</span>
            <span class="btn-price">{{ item.price.toLocaleString() }} ₽</span>
          </button>
        </div>
      </div>
    </div>

    <!-- ВЫБРАННЫЕ УСЛУГИ -->
    <div class="selected-services" v-if="selectedServices.length > 0 || selectedPack">
      <h3>
        <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
          <circle cx="12" cy="12" r="10"/>
          <polyline points="12 6 12 12 16 14"/>
        </svg>
        Выбранные услуги
      </h3>
      <div class="selected-list">
        <div v-if="selectedPack" class="selected-item pack-selected">
          <span class="pack-label">Стартер пак:</span>
          <span>{{ selectedPack.name }}</span>
          <span class="price">{{ selectedPack.price.toLocaleString() }} ₽</span>
          <button class="remove-pack" @click="removePack">×</button>
        </div>
        <div v-for="item in selectedServices" :key="item.id" class="selected-item">
          <span>{{ item.name }}</span>
          <span class="price">{{ item.price.toLocaleString() }} ₽</span>
          <button class="remove-item" @click="removeService(item.id)">×</button>
        </div>
      </div>
    </div>

    <!-- ИТОГО -->
    <div class="total-bar">
      <div class="total-content">
        <div class="total-label">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"/>
            <polyline points="12 6 12 12 16 14"/>
          </svg>
          <span>Итоговая стоимость:</span>
        </div>
        <div class="total-amount">{{ totalSum.toLocaleString() }} ₽</div>
        <div v-if="selectedPack && selectedPack.discount" class="total-discount">
          Экономия {{ selectedPack.discount }}%
        </div>
      </div>
      <button class="order-btn" @click="isModalOpen = true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <path d="M5 12h14M12 5l7 7-7 7"/>
        </svg>
        Оставить заявку
      </button>
    </div>
  </div>
  <ProjectModal :is-open="isModalOpen" @close="isModalOpen = false" />
  <AppFooter/>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { serviceCategories } from '@/data/services.js';
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
import ProjectModal from "@/components/ProjectModal.vue";

const isModalOpen = ref(false);

const starterPacks = [
  {
    id: 'basic',
    name: 'Базовый старт',
    description: 'Минимальный набор для запуска проекта',
    price: 45000,
    discount: 15,
    services: ['SEO-аудит', 'Настройка Яндекса', 'Базовое SMM']
  },
  {
    id: 'standard',
    name: 'Стандартный',
    description: 'Сбалансированный пакет для роста',
    price: 89000,
    discount: 20,
    services: ['SEO-аудит', 'Настройка Яндекса', 'Технический SEO', 'SMM-стратегия', 'Контент-план']
  },
  {
    id: 'premium',
    name: 'Премиум',
    description: 'Полный комплекс для лидерства в нише',
    price: 149000,
    discount: 25,
    services: ['SEO-аудит', 'Настройка Яндекса', 'Технический SEO', 'SMM-стратегия', 'Контент-план', 'Медийная реклама', 'Аналитика']
  }
];

const selectedServices = ref([]);
const selectedPack = ref(null);

const selectPack = (pack) => {
  if (selectedPack.value && selectedPack.value.id === pack.id) {
    selectedPack.value = null;
    return;
  }
  selectedPack.value = pack;
  selectedServices.value = [];
};

const removePack = () => {
  selectedPack.value = null;
};

const toggleService = (item) => {
  if (selectedPack.value) {
    selectedPack.value = null;
  }

  const index = selectedServices.value.findIndex(s => s.id === item.id);
  if (index > -1) {
    selectedServices.value.splice(index, 1);
  } else {
    selectedServices.value.push(item);
  }
};

const removeService = (id) => {
  const index = selectedServices.value.findIndex(s => s.id === id);
  if (index > -1) {
    selectedServices.value.splice(index, 1);
  }
};

const isSelected = (id) => {
  return selectedServices.value.some(s => s.id === id);
};

const totalSum = computed(() => {
  const servicesSum = selectedServices.value.reduce((acc, curr) => acc + curr.price, 0);
  const packSum = selectedPack.value ? selectedPack.value.price : 0;
  return servicesSum + packSum;
});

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
.calculator-container {
  max-width: 1100px;
  margin: 60px auto;
  padding: 50px;
  background: #f8f9fa;
  border-radius: 50px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.04);
  position: relative;
  overflow: hidden;
}

.calculator-container::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -50%;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(166, 43, 62, 0.03) 0%, transparent 70%);
  pointer-events: none;
}

/* ===== HERO ===== */
.calc-header {
  text-align: center;
  margin-bottom: 50px;
  position: relative;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  background: rgba(166, 43, 62, 0.08);
  color: #A62B3E;
  padding: 10px 24px;
  border-radius: 60px;
  font-weight: 700;
  font-size: 0.85rem;
  letter-spacing: 1.5px;
  margin-bottom: 20px;
  border: 1px solid rgba(166, 43, 62, 0.1);
}
.badge svg {
  width: 20px;
  height: 20px;
}
.gradient-text {
  font-size: 3.5rem;
  font-weight: 900;
  margin-bottom: 15px;
  letter-spacing: -2px;
  background: linear-gradient(135deg, #A62B3E 0%, #d8455e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
.lead {
  font-size: 1.15rem;
  color: #666;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.7;
}

/* ===== СТАРТЕР ПАКИ ===== */
.starter-packs {
  margin-bottom: 50px;
}
.section-title {
  font-size: 2rem;
  font-weight: 800;
  color: #1a1a1a;
  text-align: center;
  margin-bottom: 10px;
}
.section-subtitle {
  text-align: center;
  color: #777;
  font-size: 1.05rem;
  margin-bottom: 35px;
}

.packs-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 25px;
}

.pack-card {
  background: #ffffff;
  padding: 30px 25px 35px;
  border-radius: 25px;
  border: 2px solid #eee;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  text-align: center;
}

.pack-card:hover {
  transform: translateY(-5px);
  border-color: rgba(166, 43, 62, 0.2);
  box-shadow: 0 15px 40px rgba(0,0,0,0.05);
}

.pack-card.active {
  border-color: #A62B3E;
  background: #fff;
  transform: translateY(-5px);
  box-shadow: 0 20px 50px rgba(166, 43, 62, 0.1);
}

.pack-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 15px;
  background: rgba(166, 43, 62, 0.06);
  border-radius: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.pack-icon svg {
  width: 32px;
  height: 32px;
}

.pack-name {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 8px;
}
.pack-desc {
  font-size: 0.95rem;
  color: #777;
  line-height: 1.5;
  margin-bottom: 15px;
}
.pack-services {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  justify-content: center;
  margin-bottom: 18px;
}
.pack-service {
  font-size: 0.85rem;
  background: rgba(166, 43, 62, 0.06);
  padding: 4px 12px;
  border-radius: 20px;
  color: #555;
  display: inline-flex;
  align-items: center;
  gap: 5px;
}
.pack-service svg {
  width: 14px;
  height: 14px;
  stroke: #A62B3E;
}
.pack-price {
  font-size: 1.8rem;
  font-weight: 900;
  color: #A62B3E;
}
.pack-badge {
  position: absolute;
  top: -10px;
  right: -10px;
  background: #A62B3E;
  color: #fff;
  padding: 4px 14px;
  border-radius: 30px;
  font-size: 0.8rem;
  font-weight: 700;
}

/* ===== РАЗДЕЛИТЕЛЬ ===== */
.divider {
  display: flex;
  align-items: center;
  gap: 20px;
  justify-content: center;
  margin: 40px 0;
  color: #999;
  font-weight: 600;
  font-size: 0.95rem;
}
.divider svg {
  width: 24px;
  height: 24px;
  opacity: 0.3;
}

/* ===== КАТЕГОРИИ ===== */
.calc-grid {
  display: flex;
  flex-direction: column;
  gap: 35px;
  position: relative;
  z-index: 1;
}

.category-block {
  background: #ffffff;
  padding: 30px 35px 35px;
  border-radius: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
  border: 1px solid rgba(166, 43, 62, 0.06);
  transition: all 0.4s ease;
}
.category-block:hover {
  box-shadow: 0 20px 50px rgba(166, 43, 62, 0.06);
  border-color: rgba(166, 43, 62, 0.12);
}

.category-header {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 2px solid rgba(166, 43, 62, 0.06);
}
.category-icon {
  width: 44px;
  height: 44px;
  background: rgba(166, 43, 62, 0.06);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.category-icon svg {
  width: 24px;
  height: 24px;
}
.category-title {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin: 0;
  flex: 1;
}
.category-count {
  font-size: 0.85rem;
  color: #999;
  background: #f5f5f5;
  padding: 4px 14px;
  border-radius: 30px;
  font-weight: 600;
  flex-shrink: 0;
}

/* ===== КНОПКИ УСЛУГ ===== */
.items-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
}

.service-btn {
  background: #f8f9fa;
  border: 2px solid #eee;
  padding: 14px 18px;
  border-radius: 16px;
  cursor: pointer;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 10px;
  position: relative;
  min-height: 56px;
}

.service-btn:hover {
  border-color: #A62B3E;
  background: #fff;
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(166, 43, 62, 0.08);
}

.service-btn.active {
  background: #A62B3E;
  border-color: #A62B3E;
  color: #fff;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(166, 43, 62, 0.2);
}

.btn-text {
  font-weight: 600;
  font-size: 0.95rem;
  flex: 1;
  text-align: left;
}
.btn-price {
  font-weight: 700;
  font-size: 0.9rem;
  opacity: 0.7;
  white-space: nowrap;
  flex-shrink: 0;
}
.service-btn.active .btn-price {
  opacity: 1;
}

/* ===== ВЫБРАННЫЕ УСЛУГИ ===== */
.selected-services {
  margin-top: 40px;
  padding: 25px 30px;
  background: #ffffff;
  border-radius: 25px;
  border: 1px solid rgba(166, 43, 62, 0.08);
}
.selected-services h3 {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 1.1rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 15px;
}
.selected-services h3 svg {
  width: 22px;
  height: 22px;
}
.selected-list {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
}
.selected-item {
  background: rgba(166, 43, 62, 0.06);
  padding: 8px 16px;
  border-radius: 30px;
  display: flex;
  gap: 15px;
  align-items: center;
  font-size: 0.95rem;
  border: 1px solid rgba(166, 43, 62, 0.08);
}
.selected-item .price {
  font-weight: 700;
  color: #A62B3E;
}
.selected-item.pack-selected {
  background: rgba(166, 43, 62, 0.12);
  border-color: #A62B3E;
}
.selected-item .pack-label {
  color: #888;
  font-weight: 600;
  font-size: 0.85rem;
}
.remove-item, .remove-pack {
  background: none;
  border: none;
  color: #999;
  font-size: 1.2rem;
  cursor: pointer;
  padding: 0 4px;
  transition: color 0.2s;
  line-height: 1;
}
.remove-item:hover, .remove-pack:hover {
  color: #A62B3E;
}

/* ===== TOTAL BAR ===== */
.total-bar {
  position: sticky;
  bottom: 30px;
  background: #1a1a1a;
  padding: 25px 35px;
  border-radius: 25px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: #fff;
  margin-top: 40px;
  box-shadow: 0 20px 50px rgba(0,0,0,0.15);
  z-index: 10;
}

.total-content {
  display: flex;
  align-items: center;
  gap: 30px;
  flex-wrap: wrap;
}
.total-label {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 1.1rem;
  opacity: 0.8;
}
.total-label svg {
  width: 24px;
  height: 24px;
  stroke: #A62B3E;
}
.total-amount {
  font-size: 2.8rem;
  font-weight: 900;
  color: #A62B3E;
  letter-spacing: -1px;
}
.total-discount {
  background: rgba(166, 43, 62, 0.2);
  color: #A62B3E;
  padding: 4px 16px;
  border-radius: 30px;
  font-weight: 700;
  font-size: 0.9rem;
}

.order-btn {
  background: #A62B3E;
  color: #fff;
  border: none;
  padding: 16px 35px;
  border-radius: 16px;
  font-weight: 700;
  cursor: pointer;
  font-size: 1.05rem;
  display: flex;
  align-items: center;
  gap: 12px;
  transition: all 0.3s ease;
  flex-shrink: 0;
}
.order-btn svg {
  width: 22px;
  height: 22px;
}
.order-btn:hover {
  background: #d8455e;
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(166, 43, 62, 0.3);
}

/* ===== АНИМАЦИИ ===== */
.reveal {
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.4, 0, 0.2, 1);
}
.reveal-up {
  transform: translateY(30px);
}
.reveal.is-visible {
  opacity: 1;
  transform: translateY(0);
}

/* ===== АДАПТИВ ===== */
@media (max-width: 992px) {
  .packs-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 768px) {
  .calculator-container {
    padding: 25px;
    margin: 20px;
    border-radius: 30px;
  }
  .gradient-text {
    font-size: 2.5rem;
  }
  .packs-grid {
    grid-template-columns: 1fr;
  }
  .category-block {
    padding: 20px;
  }
  .items-grid {
    grid-template-columns: 1fr;
  }
  .total-bar {
    flex-direction: column;
    gap: 20px;
    text-align: center;
    bottom: 15px;
    padding: 20px;
  }
  .total-content {
    flex-direction: column;
    gap: 10px;
    align-items: center;
    width: 100%;
  }
  .total-amount {
    font-size: 2.2rem;
  }
  .order-btn {
    width: 100%;
    justify-content: center;
  }
  .selected-item {
    width: 100%;
    justify-content: space-between;
  }
}

@media (max-width: 480px) {
  .calculator-container {
    padding: 15px;
    border-radius: 20px;
  }
  .gradient-text {
    font-size: 2rem;
  }
  .badge {
    font-size: 0.75rem;
    padding: 6px 16px;
  }
  .service-btn {
    padding: 12px 14px;
    font-size: 0.9rem;
    min-height: 48px;
  }
  .pack-card {
    padding: 20px 15px;
  }
  .pack-price {
    font-size: 1.5rem;
  }
}
</style>