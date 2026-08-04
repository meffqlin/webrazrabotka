<template>
  <AppHeader/>
  <div class="contacts-page">
    <div class="container">

      <div class="page-header">
        <h1 class="title animate-fade-down">Контакты</h1>
        <p class="subtitle animate-fade-down delay">Свяжитесь с нами удобным способом или оставьте заявку ниже.</p>
      </div>

      <div class="top-layout">

        <div class="info-card animate-fade-right">
          <div class="info-content">

            <div class="info-item">
              <div class="icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
              </div>
              <div class="text-box">
                <span class="label">Офис в Нижнем Новгороде</span>
                <span class="value">ул. Родионова, 193, корп. 6, офис 8</span>
              </div>
            </div>

            <div class="info-item">
              <div class="icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>
              </div>
              <div class="text-box">
                <span class="label">Телефон</span>
                <a href="tel:+79056611860" class="value link">+7 (905) 661-18-60</a>
              </div>
            </div>

            <div class="info-item">
              <div class="icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
              </div>
              <div class="text-box">
                <span class="label">Email</span>
                <a href="mailto:support@webrazrabotka.ru" class="value link">support@webrazrabotka.ru</a>
              </div>
            </div>

            <div class="info-item">
              <div class="icon-box">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
              </div>
              <div class="text-box">
                <span class="label">Режим работы</span>
                <span class="value">Пн-Чт 09:00–18:00 <br> Пт 10:00–16:00</span>
              </div>
            </div>

          </div>
        </div>

        <!-- Правая карточка (Карта) -->
        <div class="map-card animate-fade-left">
          <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3A237f766d23abaf67dddfdcfd5d623fd25b69657c07c9fd7f6f2a0175a05254db&amp;source=constructor" width="627" height="497" frameborder="0"></iframe>
        </div>

      </div>

      <!-- Нижний блок: Форма заявки -->
      <div class="bottom-layout animate-fade-up">

      </div>

    </div>
  </div>
  <ContactSection />
  <AppFooter/>
</template>

<script setup>
// Не забудь импортировать свой компонент!
import ContactSection from '@/components/ContactSection.vue';
import AppHeader from "@/components/AppHeader.vue";
import AppFooter from "@/components/AppFooter.vue";
</script>

<style scoped>
/* Общий фон страницы */
.contacts-page {
  background-image: url('/src/assets/images/circles-bg.png');
  background-size: cover;
  background-attachment: fixed;
  padding: 60px 20px 100px;
  min-height: 100vh;
  font-family: Arial, sans-serif;
}
.container {
  max-width: 1200px;
  margin: 0 auto;
}

/* Заголовок страницы */
.page-header {
  text-align: center;
  margin-bottom: 50px;
}
.title {
  font-size: 3rem;
  color: #A62B3E;
  margin: 0 0 10px 0;
  font-weight: bold;
}
.subtitle {
  color: #666;
  font-size: 1.1rem;
  margin: 0;
}

/* Сетка для контактов и карты */
.top-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 30px;
  margin-bottom: 40px;
  align-items: stretch; /* Карточки будут одинаковой высоты */
}

/* Левая карточка */
.info-card {
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-radius: 30px;
  padding: 50px;
  box-shadow: 0 20px 50px rgba(166, 43, 62, 0.08);
  display: flex;
  flex-direction: column;
  justify-content: center; /* Центрируем контент по вертикали, чтобы не было дыры снизу */
}
.info-content {
  display: flex;
  flex-direction: column;
  gap: 35px; /* Воздух между строками */
}
.info-item {
  display: flex;
  align-items: center;
  gap: 20px;
  transition: transform 0.3s ease;
}
.info-item:hover {
  transform: translateX(10px);
}

/* Иконки SVG */
.icon-box {
  width: 50px;
  height: 50px;
  border-radius: 15px;
  background: rgba(166, 43, 62, 0.1); /* Полупрозрачный винный */
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}
.icon-box svg {
  width: 24px;
  height: 24px;
  color: #A62B3E;
}

/* Тексты внутри карточки */
.text-box {
  display: flex;
  flex-direction: column;
}
.label {
  font-size: 0.85rem;
  color: #888;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: 4px;
  font-weight: 600;
}
.value {
  font-size: 1.1rem;
  color: #222;
  font-weight: bold;
}
.link {
  text-decoration: none;
  transition: color 0.3s ease;
}
.link:hover {
  color: #A62B3E;
}

/* Карта */
.map-card {
  border-radius: 30px;
  overflow: hidden;
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.1);
  min-height: 450px;
  border: 5px solid #fff;
}

.animate-fade-down {
  animation: fadeDown 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-fade-right {
  animation: fadeRight 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-fade-left {
  animation: fadeLeft 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-fade-up {
  animation: fadeUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

/* Задержки для последовательного появления */
.delay {
  animation-delay: 0.2s;
}

/* КЛЮЧЕВЫЕ КАДРЫ */
@keyframes fadeDown {
  0% {
    opacity: 0;
    transform: translateY(-30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeUp {
  0% {
    opacity: 0;
    transform: translateY(30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeRight {
  0% {
    opacity: 0;
    transform: translateX(-30px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fadeLeft {
  0% {
    opacity: 0;
    transform: translateX(30px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Адаптивность */
@media (max-width: 768px) {
  .top-layout {
    grid-template-columns: 1fr;
  }

  .info-card {
    padding: 30px;
  }

  .title {
    font-size: 2rem;
  }

  .map-card {
    min-height: 300px;
  }
}

</style>