<template>
  <AppHeader />
  <div class="about-page">
    <div class="container">

      <header class="about-hero reveal reveal-up">
        <div class="badge">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            <polyline points="9 12 11 14 15 10"/>
          </svg>
          О нас
        </div>
        <h1 class="gradient-text">О нашем агентстве</h1>
        <p class="lead">Мы создаём цифровые продукты, которые меняют рынок. 16 лет опыта, 2000+ проектов и команда экспертов, которые живут кодом и результатами.</p>
        <div class="hero-stats">
          <div class="hero-stat">
            <span class="hero-stat-number">16</span>
            <span class="hero-stat-label">лет работы</span>
          </div>
          <div class="hero-stat-divider"></div>
          <div class="hero-stat">
            <span class="hero-stat-number">2000+</span>
            <span class="hero-stat-label">проектов</span>
          </div>
          <div class="hero-stat-divider"></div>
          <div class="hero-stat">
            <span class="hero-stat-number">20</span>
            <span class="hero-stat-label">экспертов</span>
          </div>
        </div>
      </header>

      <section class="mission-section reveal reveal-left">
        <div class="mission-content">
          <div class="mission-text">
            <h2>Больше, чем просто разработка</h2>
            <p>Мы работаем на стыке маркетинга и IT, создавая не просто сайты, а полноценные бизнес-инструменты. Наша команда — это эксперты, которые живут кодом и результатами клиентов. Каждый элемент в наших макетах подчинен строгим задачам вашего бизнеса.</p>
            <p>За 16 лет работы мы научились предугадывать потребности рынка и внедрять решения, которые приносят измеримую прибыль.</p>
          </div>
          <div class="mission-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 2 7 12 12 22 7 12 2"/>
              <polyline points="2 12 12 17 22 12"/>
              <polyline points="2 17 12 22 22 17"/>
            </svg>
          </div>
        </div>
      </section>

      <section class="stats-section" ref="statsSection">
        <div class="stats-grid">
          <div class="stat-card reveal reveal-up" style="transition-delay: 0.1s;">
            <div class="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <span class="counter">{{ animatedStats.years }}</span>
            <span class="stat-label">лет уверенной работы</span>
          </div>
          <div class="stat-card reveal reveal-up" style="transition-delay: 0.2s;">
            <div class="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
                <rect x="2" y="3" width="20" height="14" rx="2"/>
                <line x1="8" y1="21" x2="16" y2="21"/>
                <line x1="12" y1="17" x2="12" y2="21"/>
              </svg>
            </div>
            <span class="counter">{{ animatedStats.projects }}+</span>
            <span class="stat-label">реализованных проектов</span>
          </div>
          <div class="stat-card reveal reveal-up" style="transition-delay: 0.3s;">
            <div class="stat-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
                <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                <circle cx="12" cy="7" r="4"/>
              </svg>
            </div>
            <span class="counter">{{ animatedStats.experts }}</span>
            <span class="stat-label">золотых экспертов</span>
          </div>
        </div>
      </section>

      <section class="principles-section">
        <h2 class="section-title reveal reveal-up">Наши принципы</h2>
        <p class="section-subtitle reveal reveal-up">Как мы работаем, чтобы вы получали лучший результат</p>
        <div class="principles-grid">
          <div class="principle-card reveal reveal-up" style="transition-delay: 0.1s;">
            <div class="principle-number">01</div>
            <div class="principle-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
                <path d="M12 6v6l4 2"/>
              </svg>
            </div>
            <h3>Глубокое погружение</h3>
            <p>Анализируем бизнес-процессы клиента, чтобы сделать продукт эффективнее конкурентов.</p>
          </div>
          <div class="principle-card reveal reveal-up" style="transition-delay: 0.2s;">
            <div class="principle-number">02</div>
            <div class="principle-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
                <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
              </svg>
            </div>
            <h3>Скорость и качество</h3>
            <p>Используем современные технологии и подходы для быстрой и надёжной разработки.</p>
          </div>
          <div class="principle-card reveal reveal-up" style="transition-delay: 0.3s;">
            <div class="principle-number">03</div>
            <div class="principle-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="#A62B3E" stroke-width="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                <polyline points="9 12 11 14 15 10"/>
              </svg>
            </div>
            <h3>Прозрачность</h3>
            <p>Открыто отчитываемся по каждому этапу работы и всегда на связи с клиентом.</p>
          </div>
        </div>
      </section>

       <ManagerSlider/>

    </div>
  </div>
  <ContactSection/>
  <AppFooter />
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
import ContactSection from "@/components/ContactSection.vue";
import ManagerSlider from "@/components/ManagerSlider.vue";

const statsSection = ref(null);
const animatedStats = reactive({ years: 0, projects: 0, experts: 0 });
const hasAnimated = ref(false);

const animateValue = (target, duration, prop) => {
  let start = 0;
  const step = target / (duration / 20);
  const interval = setInterval(() => {
    start += step;
    animatedStats[prop] = Math.floor(start);
    if (start >= target) {
      animatedStats[prop] = target;
      clearInterval(interval);
    }
  }, 20);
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

  // Анимация счетчиков
  const statsObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !hasAnimated.value) {
      animateValue(16, 2000, 'years');
      animateValue(2000, 2000, 'projects');
      animateValue(20, 2000, 'experts');
      hasAnimated.value = true;
    }
  }, { threshold: 0.3 });

  if (statsSection.value) statsObserver.observe(statsSection.value);
});
</script>

<style scoped>

.about-page {
  padding: 120px 20px;
  background: #f8f9fa;
  background-image:
      radial-gradient(circle at 10% 20%, rgba(166, 43, 62, 0.03) 0%, transparent 50%),
      radial-gradient(circle at 90% 80%, rgba(166, 43, 62, 0.03) 0%, transparent 50%);
  overflow-x: hidden;
}

.container { max-width: 1100px; margin: 0 auto; }


.reveal {
  opacity: 0;
  transition: all 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94);
}
.reveal-up { transform: translateY(60px); }
.reveal-left { transform: translateX(-60px); }
.reveal.is-visible {
  opacity: 1;
  transform: translate(0);
}

.about-hero {
  text-align: center;
  margin-bottom: 100px;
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
  margin: 0 auto 50px;
  line-height: 1.8;
}
.hero-stats {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 40px;
  padding: 30px 0;
  border-top: 1px solid rgba(166, 43, 62, 0.08);
  border-bottom: 1px solid rgba(166, 43, 62, 0.08);
}
.hero-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
}
.hero-stat-number {
  font-size: 2.5rem;
  font-weight: 900;
  color: #A62B3E;
  line-height: 1;
}
.hero-stat-label {
  font-size: 0.9rem;
  color: #888;
  margin-top: 6px;
  font-weight: 500;
}
.hero-stat-divider {
  width: 2px;
  height: 40px;
  background: rgba(166, 43, 62, 0.1);
}

.mission-section {
  margin-bottom: 100px;
}
.mission-content {
  display: flex;
  align-items: center;
  gap: 60px;
  background: #ffffff;
  padding: 60px 70px;
  border-radius: 40px;
  box-shadow: 0 20px 60px rgba(0,0,0,0.04);
  border: 1px solid rgba(166, 43, 62, 0.06);
}
.mission-text { flex: 1.5; }
.mission-text h2 {
  font-size: 2.5rem;
  font-weight: 800;
  color: #1a1a1a;
  margin-bottom: 20px;
}
.mission-text p {
  font-size: 1.1rem;
  color: #555;
  line-height: 1.9;
  margin-bottom: 15px;
}
.mission-text p:last-child { margin-bottom: 0; }
.mission-icon {
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
}
.mission-icon svg {
  width: 200px;
  height: 200px;
}

.stats-section {
  margin-bottom: 100px;
}
.stats-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
.stat-card {
  background: #ffffff;
  padding: 40px 30px;
  border-radius: 30px;
  text-align: center;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
  border: 1px solid rgba(166, 43, 62, 0.06);
  transition: all 0.4s ease;
}
.stat-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 25px 50px rgba(166, 43, 62, 0.08);
  border-color: rgba(166, 43, 62, 0.12);
}
.stat-icon {
  width: 60px;
  height: 60px;
  margin: 0 auto 15px;
  background: rgba(166, 43, 62, 0.06);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.stat-icon svg {
  width: 30px;
  height: 30px;
}
.counter {
  display: block;
  font-size: 3.5rem;
  font-weight: 900;
  color: #A62B3E;
  line-height: 1;
}
.stat-label {
  display: block;
  margin-top: 10px;
  font-weight: 600;
  font-size: 0.95rem;
  color: #666;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.principles-section {
  margin-bottom: 100px;
}
.section-title {
  text-align: center;
  font-size: 3rem;
  font-weight: 800;
  color: #1a1a1a;
  margin-bottom: 10px;
}
.section-subtitle {
  text-align: center;
  color: #777;
  font-size: 1.1rem;
  margin-bottom: 50px;
}
.principles-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}
.principle-card {
  background: #ffffff;
  padding: 40px 30px 35px;
  border-radius: 30px;
  box-shadow: 0 10px 30px rgba(0,0,0,0.03);
  border: 1px solid rgba(166, 43, 62, 0.06);
  text-align: center;
  transition: all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94);
  position: relative;
  overflow: hidden;
}
.principle-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #A62B3E, #d8455e);
  transform: scaleX(0);
  transition: transform 0.4s ease;
}
.principle-card:hover::before {
  transform: scaleX(1);
}
.principle-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 25px 50px rgba(166, 43, 62, 0.08);
  border-color: rgba(166, 43, 62, 0.12);
}
.principle-number {
  font-size: 3.5rem;
  font-weight: 900;
  color: rgba(166, 43, 62, 0.08);
  line-height: 1;
  margin-bottom: 10px;
}
.principle-icon {
  width: 56px;
  height: 56px;
  margin: 0 auto 15px;
  background: rgba(166, 43, 62, 0.06);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.principle-icon svg {
  width: 28px;
  height: 28px;
}
.principle-card h3 {
  font-size: 1.3rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 12px;
}
.principle-card p {
  font-size: 1rem;
  color: #666;
  line-height: 1.7;
}

.member-avatar svg {
  width: 40px;
  height: 40px;
}
.team-member h4 {
  font-size: 1.2rem;
  font-weight: 700;
  color: #1a1a1a;
  margin-bottom: 4px;
}
.member-role {
  display: block;
  font-size: 0.9rem;
  font-weight: 600;
  color: #A62B3E;
  margin-bottom: 12px;
}
.team-member p {
  font-size: 0.95rem;
  color: #666;
  line-height: 1.6;
}

@media (max-width: 992px) {
  .gradient-text { font-size: 3.5rem; }
  .mission-content { flex-direction: column; text-align: center; padding: 40px; }
  .mission-icon svg { width: 150px; height: 150px; }
  .principles-grid { grid-template-columns: repeat(2, 1fr); }
}

@media (max-width: 768px) {
  .about-page { padding: 80px 15px; }
  .gradient-text { font-size: 2.8rem; }
  .hero-stats { gap: 20px; flex-wrap: wrap; }
  .hero-stat-number { font-size: 2rem; }
  .stats-grid { grid-template-columns: 1fr; }
  .principles-grid { grid-template-columns: 1fr; }
  .mission-content { padding: 30px 20px; }
  .section-title { font-size: 2.5rem; }
  .lead { font-size: 1.1rem; }
}

@media (max-width: 480px) {
  .gradient-text { font-size: 2.2rem; }
  .hero-stat-divider { display: none; }
  .mission-icon svg { width: 120px; height: 120px; }
}
</style>