<template>
  <AppHeader/>
  <div class="ads-page">
    <div class="container">

      <!-- HERO-БЛОК С ПАРТИКЛАМИ -->
      <header class="page-header reveal reveal-up">
        <div class="badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
          Performance-маркетинг
        </div>
        <h1 class="gradient-text">Контекстная и таргетированная реклама</h1>
        <p class="lead">Мгновенный приток целевой аудитории. Мы настраиваем кампании так, чтобы каждый ваш рекламный бюджет приносил измеримую прибыль и новых клиентов.</p>
        <div class="hero-stats">
          <div class="stat-item">
            <span class="stat-number">4.7</span>
            <span class="stat-label">Средний ROI</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">156%</span>
            <span class="stat-label">Прирост конверсий</span>
          </div>
          <div class="stat-item">
            <span class="stat-number">24/7</span>
            <span class="stat-label">Автоматизация</span>
          </div>
        </div>
      </header>

      <!-- БЛОК ПРЕИМУЩЕСТВ С УЛУЧШЕННЫМИ ИКОНКАМИ -->
      <section class="content-section">
        <h2 class="section-title reveal reveal-up">Ваша прибыль под контролем</h2>
        <div class="grid-three">
          <div class="card reveal reveal-up" style="transition-delay: 0.1s;">
            <div class="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <h3>Быстрый старт</h3>
            <p>Ваше объявление появляется в выдаче поисковиков или лентах соцсетей сразу после запуска кампании. Первые заявки — в первые же дни.</p>
            <div class="card-hover-line"></div>
          </div>
          <div class="card reveal reveal-up" style="transition-delay: 0.2s;">
            <div class="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"/>
                <circle cx="12" cy="12" r="4"/>
                <line x1="12" y1="2" x2="12" y2="4"/>
                <line x1="12" y1="20" x2="12" y2="22"/>
                <line x1="2" y1="12" x2="4" y2="12"/>
                <line x1="20" y1="12" x2="22" y2="12"/>
              </svg>
            </div>
            <h3>Точечный таргетинг</h3>
            <p>Рекламу видят только те, кто действительно заинтересован в вашем продукте: настройки по интересам, геолокации, демографии и поведению.</p>
            <div class="card-hover-line"></div>
          </div>
          <div class="card reveal reveal-up" style="transition-delay: 0.3s;">
            <div class="icon-wrapper">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <path d="M7 12h10M12 7v10"/>
                <path d="M3 16h4M17 16h4M3 8h4M17 8h4"/>
              </svg>
            </div>
            <h3>Прозрачная аналитика</h3>
            <p>Мы оптимизируем бюджет ежедневно, исключая неэффективные площадки и отслеживая стоимость каждой заявки.</p>
            <div class="card-hover-line"></div>
          </div>
        </div>
      </section>

      <!-- БЛОК КОНТЕКСТНОЙ РЕКЛАМЫ -->
      <section class="content-section highlight reveal reveal-left">
        <div class="layout-flex">
          <div class="text-side">
            <div class="section-label">
              <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              Яндекс.Директ
            </div>
            <h2>Горячий спрос</h2>
            <p class="highlight-desc">Захватываем внимание тех, кто ищет ваш продукт прямо сейчас. Работаем в поиске и рекламной сети Яндекса (РСЯ).</p>
            <ul class="check-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Глубокая проработка семантического ядра и минус-слов.
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Создание релевантных объявлений для каждого запроса.
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <polyline points="20 6 9 17 4 12"/>
                </svg>
                Работа с CTR и ставками для снижения цены клика.
              </li>
            </ul>
          </div>
          <div class="icon-side">
            <div class="floating-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
              <div class="glow-ring"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- БЛОК ТАРГЕТА С КАРТОЧКАМИ -->
      <section class="content-section">
        <h2 class="section-title reveal reveal-up">Таргетированная реклама в соцсетях</h2>
        <div class="card-wide reveal reveal-up">
          <div class="wide-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="1.5">
              <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/>
              <circle cx="8" cy="10" r="1.5" fill="#A62B3E"/>
              <circle cx="12" cy="10" r="1.5" fill="#A62B3E"/>
              <circle cx="16" cy="10" r="1.5" fill="#A62B3E"/>
            </svg>
          </div>
          <p>Используем сложные алгоритмы парсинга аудиторий, чтобы находить идеальных покупателей. Создаем креативы, которые останавливают скролл и заставляют перейти на сайт.</p>
          <div class="wide-features">
            <span>Look-alike аудитории</span>
            <span>Ретаргетинг</span>
            <span>Динамические объявления</span>
          </div>
        </div>
      </section>

      <!-- ДОПОЛНИТЕЛЬНЫЙ БЛОК: КЕЙСЫ / ЦИФРЫ -->
      <section class="content-section stats-section">
        <div class="stats-grid">
          <div class="stats-card reveal reveal-up" style="transition-delay: 0.1s;">
            <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="1.8">
              <rect x="2" y="7" width="20" height="14" rx="2"/>
              <path d="M16 21V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v16"/>
            </svg>
            <div class="stats-number">12.4K</div>
            <div class="stats-desc">Привлеченных пользователей</div>
          </div>
          <div class="stats-card reveal reveal-up" style="transition-delay: 0.2s;">
            <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="1.8">
              <path d="M23 6l-7.5 7.5-5-5L1 18"/>
              <path d="M17 6h6v6"/>
            </svg>
            <div class="stats-number">287%</div>
            <div class="stats-desc">Рост конверсий за 3 месяца</div>
          </div>
          <div class="stats-card reveal reveal-up" style="transition-delay: 0.3s;">
            <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="1.8">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <div class="stats-number">34%</div>
            <div class="stats-desc">Снижение CPA</div>
          </div>
        </div>
      </section>

    </div>
  </div>
  <ContactSection/>
  <AppFooter/>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
import ContactSection from "@/components/ContactSection.vue";

onMounted(() => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});
</script>

<style scoped>
.ads-page {
  padding: 120px 20px;
  overflow-x: hidden;
}

.container { max-width: 1200px; margin: 0 auto; }

/* ===== АНИМАЦИИ ===== */
.reveal {
  opacity: 0;
  transition: all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.reveal-up { transform: translateY(60px); }
.reveal-left { transform: translateX(-60px); }
.reveal.is-visible { opacity: 1; transform: translate(0); }

/* ===== HERO ===== */
.page-header {
  text-align: center;
  margin-bottom: 120px;
  position: relative;
}
.badge {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  background: rgba(166, 43, 62, 0.08);
  color: #A62B3E;
  padding: 12px 28px;
  border-radius: 60px;
  font-weight: 700;
  font-size: 0.9rem;
  letter-spacing: 1.5px;
  margin-bottom: 30px;
  border: 1px solid rgba(166, 43, 62, 0.15);
  backdrop-filter: blur(10px);
}
.badge svg {
  width: 20px;
  height: 20px;
}
.gradient-text {
  font-size: 4.8rem;
  font-weight: 900;
  margin-bottom: 30px;
  letter-spacing: -3px;
  background: linear-gradient(135deg, #A62B3E 0%, #d8455e 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  line-height: 1.1;
}
.lead {
  font-size: 1.35rem;
  color: #555;
  max-width: 750px;
  line-height: 1.9;
  margin: 0 auto 50px;
}
.hero-stats {
  display: flex;
  justify-content: center;
  gap: 60px;
  padding: 30px 0;
}
.stat-item {
  display: flex;
  flex-direction: column;
}
.stat-number {
  font-size: 2.8rem;
  font-weight: 900;
  color: #A62B3E;
  line-height: 1;
}
.stat-label {
  font-size: 0.95rem;
  color: #888;
  margin-top: 8px;
  font-weight: 500;
}

/* ===== СЕКЦИИ ===== */
.content-section { margin-bottom: 120px; }
.section-title {
  text-align: center;
  font-size: 3.2rem;
  color: #1a1a1a;
  margin-bottom: 60px;
  letter-spacing: -1px;
  font-weight: 800;
}

/* ===== КАРТОЧКИ ===== */
.grid-three {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 35px;
}
.card {
  background: #fff;
  padding: 45px 35px;
  border-radius: 30px;
  box-shadow: 0 15px 40px rgba(0,0,0,0.04);
  border: 1px solid rgba(166, 43, 62, 0.06);
  transition: all 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  position: relative;
  overflow: hidden;
}
.card:hover {
  transform: translateY(-15px);
  box-shadow: 0 30px 60px rgba(166, 43, 62, 0.12);
  border-color: rgba(166, 43, 62, 0.2);
}
.icon-wrapper {
  width: 70px;
  height: 70px;
  background: linear-gradient(135deg, #fff0f2 0%, #fce4e8 100%);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 25px;
  color: #A62B3E;
  transition: all 0.4s ease;
}
.card:hover .icon-wrapper {
  transform: scale(1.1) rotate(-8deg);
  background: linear-gradient(135deg, #A62B3E 0%, #d8455e 100%);
  color: #fff;
}
.icon-wrapper svg {
  width: 34px;
  height: 34px;
  transition: stroke 0.4s ease;
}
.card:hover .icon-wrapper svg {
  stroke: #fff;
}
.card h3 {
  font-size: 1.8rem;
  margin-bottom: 18px;
  color: #1a1a1a;
  font-weight: 700;
}
.card p {
  font-size: 1.05rem;
  color: #666;
  line-height: 1.7;
  margin-bottom: 20px;
}
.card-hover-line {
  width: 0;
  height: 3px;
  background: linear-gradient(90deg, #A62B3E, #d8455e);
  transition: width 0.5s ease;
  border-radius: 3px;
}
.card:hover .card-hover-line {
  width: 60px;
}

/* ===== HIGHLIGHT БЛОК ===== */
.highlight {
  background: #ffffff;
  padding: 70px 80px;
  border-radius: 50px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.04);
  border: 1px solid rgba(166, 43, 62, 0.08);
}
.layout-flex {
  display: flex;
  align-items: center;
  gap: 70px;
  justify-content: space-between;
}
.text-side { flex: 1.4; }
.section-label {
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 700;
  color: #A62B3E;
  letter-spacing: 1px;
  margin-bottom: 15px;
}
.section-label svg {
  width: 24px;
  height: 24px;
}
.text-side h2 {
  font-size: 3rem;
  margin-bottom: 20px;
  color: #1a1a1a;
  font-weight: 800;
}
.highlight-desc {
  font-size: 1.2rem;
  color: #555;
  line-height: 1.9;
  margin-bottom: 35px;
}
.check-list {
  list-style: none;
  padding: 0;
}
.check-list li {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 18px;
  font-size: 1.05rem;
  color: #444;
  line-height: 1.6;
  padding: 12px 20px;
  background: rgba(166, 43, 62, 0.03);
  border-radius: 12px;
  transition: all 0.3s ease;
}
.check-list li:hover {
  background: rgba(166, 43, 62, 0.08);
  transform: translateX(8px);
}
.check-list li svg {
  width: 22px;
  height: 22px;
  stroke: #A62B3E;
  flex-shrink: 0;
}

/* ===== ФЛОАТ ИКОНКА ===== */
.icon-side { flex: 1; display: flex; justify-content: center; }
.floating-icon {
  width: 260px;
  height: 260px;
  background: linear-gradient(135deg, #fff0f2 0%, #ffffff 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  box-shadow: 0 20px 50px rgba(166, 43, 62, 0.08);
}
.floating-icon svg {
  width: 130px;
  height: 130px;
  position: relative;
  z-index: 2;
}
.glow-ring {
  position: absolute;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 2px solid rgba(166, 43, 62, 0.1);
  animation: pulse-ring 3s ease-in-out infinite;
}
@keyframes pulse-ring {
  0% { transform: scale(1); opacity: 0.5; }
  50% { transform: scale(1.15); opacity: 0.1; }
  100% { transform: scale(1); opacity: 0.5; }
}
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-25px); }
}
.floating-icon {
  animation: float 6s ease-in-out infinite;
}

/* ===== ШИРОКАЯ КАРТОЧКА ===== */
.card-wide {
  background: #fff;
  padding: 60px;
  border-radius: 40px;
  box-shadow: 0 15px 40px rgba(0,0,0,0.04);
  text-align: center;
  border: 1px solid rgba(166, 43, 62, 0.06);
  transition: all 0.5s ease;
}
.card-wide:hover {
  transform: translateY(-8px);
  box-shadow: 0 30px 60px rgba(166, 43, 62, 0.08);
}
.wide-icon {
  width: 80px;
  height: 80px;
  margin: 0 auto 25px;
  background: linear-gradient(135deg, #fff0f2, #fce4e8);
  border-radius: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.wide-icon svg {
  width: 44px;
  height: 44px;
}
.card-wide p {
  font-size: 1.2rem;
  color: #555;
  line-height: 1.8;
  max-width: 750px;
  margin: 0 auto 30px;
}
.wide-features {
  display: flex;
  justify-content: center;
  gap: 20px;
  flex-wrap: wrap;
}
.wide-features span {
  padding: 8px 24px;
  background: rgba(166, 43, 62, 0.06);
  border-radius: 30px;
  font-size: 0.95rem;
  font-weight: 600;
  color: #A62B3E;
  border: 1px solid rgba(166, 43, 62, 0.1);
  transition: all 0.3s ease;
}
.wide-features span:hover {
  background: #A62B3E;
  color: #fff;
  transform: translateY(-3px);
}

/* ===== СТАТИСТИКА ===== */
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
.stats-card {
  background: #fff;
  padding: 40px 30px;
  border-radius: 30px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
  border: 1px solid rgba(166, 43, 62, 0.06);
  transition: all 0.4s ease;
}
.stats-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(166, 43, 62, 0.08);
}
.stats-card svg {
  width: 40px;
  height: 40px;
  stroke: #A62B3E;
  margin-bottom: 15px;
}
.stats-number {
  font-size: 3rem;
  font-weight: 900;
  color: #1a1a1a;
  line-height: 1.2;
}
.stats-desc {
  font-size: 1rem;
  color: #777;
  margin-top: 8px;
}

/* ===== АДАПТИВ ===== */
@media (max-width: 1024px) {
  .gradient-text { font-size: 3.5rem; }
  .grid-three { grid-template-columns: 1fr 1fr; }
  .layout-flex { flex-direction: column-reverse; text-align: center; }
  .check-list li { justify-content: center; }
  .stats-grid { grid-template-columns: 1fr 1fr; }
}

@media (max-width: 768px) {
  .gradient-text { font-size: 2.8rem; letter-spacing: -1px; }
  .grid-three { grid-template-columns: 1fr; }
  .hero-stats { gap: 30px; flex-wrap: wrap; }
  .highlight { padding: 40px 25px; }
  .floating-icon { width: 180px; height: 180px; }
  .floating-icon svg { width: 90px; height: 90px; }
  .stats-grid { grid-template-columns: 1fr; }
  .card-wide { padding: 35px 20px; }
  .section-title { font-size: 2.5rem; }
  .text-side h2 { font-size: 2.2rem; }
  .wide-features span { padding: 6px 18px; font-size: 0.85rem; }
}

@media (max-width: 480px) {
  .ads-page { padding: 80px 15px; }
  .gradient-text { font-size: 2.2rem; }
  .lead { font-size: 1.1rem; }
  .stat-number { font-size: 2rem; }
}
</style>