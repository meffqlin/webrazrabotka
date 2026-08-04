<script setup>

import { ref } from 'vue'

import StatsSection from '../components/StatsSection.vue'
import ServicesSection from '../components/ServicesSection.vue'
import ProjectModal from '../components/ProjectModal.vue'
import PortfolioSection from "../components/PortfolioSection.vue";
import TariffBlock from "../components/TariffBlock.vue";
import ManagerSlider from "../components/ManagerSlider.vue";
import ContactSection from "../components/ContactSection.vue";
import AppFooter from "../components/AppFooter.vue";

import { useRouter } from 'vue-router';

const router = useRouter();

const goToCalculator = () => {
  router.push('/calc');
};

const isBurgerOpen = ref(false)

const closeBurger = () => {

  isBurgerOpen.value = false

}
const isModalOpen = ref(false)

</script>

<template>

  <div class="hero-screen">
    <header class="header animate-fade-in">
      <div class="header-container header-flex">
        <a href="/" class="logo" title="На главную">
          <img src="/src/assets/icons/logo.png" alt="Логотип" class="logo-icon" />
          <div class="logo-titles">
            <span class="logo-desc">агентство интернет-маркетинга</span>
            <span class="logo-name">ВЕБРАЗРАБОТКА</span>
          </div>
        </a>

        <nav class="nav-desktop">

          <router-link to="/about" class="nav-item">о нас</router-link>
          <router-link to="/portfolio" class="nav-item">портфолио</router-link>
          <router-link to="/calc" class="nav-item">калькулятор</router-link>
          <router-link to="/contacts" class="nav-item">контакты</router-link>

        </nav>
        <button
            class="burger-trigger"
            :class="{ 'is-active': isBurgerOpen }"
            @click="isBurgerOpen = !isBurgerOpen"
            aria-label="Открыть меню"
        >

          <span class="burger-line"></span>
          <span class="burger-line"></span>
          <span class="burger-line"></span>
        </button>
      </div>
    </header>

    <Transition name="slide-menu">
      <div v-if="isBurgerOpen" class="mobile-menu">
        <nav class="nav-mobile">
          <router-link to="/about" class="nav-item">о нас</router-link>
          <router-link to="/portfolio" class="nav-item">портфолио</router-link>
          <router-link to="/calc" class="nav-item">калькулятор</router-link>
          <router-link to="/contacts" class="nav-item">контакты</router-link>
        </nav>
      </div>
    </Transition>

    <main class="hero-main">
      <div class="hero-center-wrapper">
        <div class="hero-layout">
          <div class="hero-image-side animate-slide-up">
            <img src="/src/assets/images/devices.png" alt="Девайсы" class="devices-preview" />
          </div>
          <div class="hero-text-side animate-slide-right">
            <h1 class="main-title">
              Разрабатываем<br>
              эксклюзивные сайты<br>
              для активных продаж
            </h1>
            <p class="description">
              Уже 17 лет наша команда экспертов создает уникальные сайты на Bitrix, WordPress и Joomla с учетом вашего фирменного стиля и без использования шаблонов. Мы внедрили лучшие инструменты лидеров рынка в собственные решения, чтобы гарантированно повысить прибыль вашего бизнеса.
            </p>

            <div class="actions">
              <button class="base-btn btn-fill" @click="isModalOpen = true">Оставить заявку</button>
              <button class="base-btn btn-stroke" @click="goToCalculator">Рассчитать стоимость</button>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>

  <StatsSection />
  <ServicesSection />
  <PortfolioSection/>
  <TariffBlock/>
  <ManagerSlider />
  <ContactSection/>
  <AppFooter/>
  <ProjectModal :is-open="isModalOpen" @close="isModalOpen = false" />

</template>



<style scoped>

.hero-screen {

  width: 100%;

  min-height: 819px;

  background-image: url('/src/assets/images/ba.png');

  background-size: cover;

  background-position: center;

  position: relative;

  overflow-x: hidden;

}



.header-container {

  width: 100%;

  max-width: 1440px;

  margin: 0 auto;

  padding: 0 140px;

  box-sizing: border-box;

}



.header-flex {

  display: flex;

  justify-content: space-between;

  align-items: center;

  padding-top: 40px;

  position: relative;

  z-index: 1010;

}



.logo {

  display: flex;

  align-items: center;

  gap: 15px;

  text-decoration: none;

  transition: opacity 0.2s ease;

}

.logo:hover { opacity: 0.9; }

.logo-icon { height: 50px; }

.logo-titles {

  display: flex;

  flex-direction: column;

  color: #ffffff;

  font-family: Arial, sans-serif;

}

.logo-desc {

  font-size: 0.75rem;

  opacity: 0.8;

  text-transform: lowercase;

}

.logo-name {

  font-size: 1.5rem;

  font-weight: 900;

  letter-spacing: 0.5px;

}

.nav-desktop {
  display: flex;
  gap: 30px;

}

.nav-item {
  color: #ffffff;
  text-decoration: none;
  font-family: Arial, sans-serif;
  font-size: 1rem;
  position: relative;
  padding-bottom: 6px;

}

.nav-item::after {

  content: '';

  position: absolute;

  left: 0;

  bottom: 0;

  width: 100%;

  height: 1.5px;

  background-color: #ffffff;

  transform: scaleX(0);

  transform-origin: left;

  transition: transform 0.3s ease;

}

.nav-item:hover::after { transform: scaleX(1); }




.burger-trigger {

  display: none;

  flex-direction: column;

  justify-content: space-between;

  width: 30px;

  height: 20px;

  background: none;

  border: none;

  cursor: pointer;

  padding: 0;

}

.burger-line {

  width: 100%;

  height: 2.5px;

  background-color: #ffffff;

  transition: all 0.3s ease;

}

.burger-trigger.is-active .burger-line:nth-child(1) { transform: translateY(8.5px) rotate(45deg); }

.burger-trigger.is-active .burger-line:nth-child(2) { opacity: 0; }

.burger-trigger.is-active .burger-line:nth-child(3) { transform: translateY(-9px) rotate(-45deg); }

.mobile-menu {

  position: fixed;

  top: 0;

  left: 0;

  width: 100vw;

  height: 100vh;

  background-color: rgba(166, 43, 62, 0.98);

  backdrop-filter: blur(10px);

  -webkit-backdrop-filter: blur(10px);

  display: flex;

  justify-content: center;

  align-items: center;

  z-index: 1000;

}

.nav-mobile {

  display: flex;

  flex-direction: column;

  gap: 35px;

  text-align: center;

}

.mobile-nav-item {

  color: #ffffff;

  text-decoration: none;

  font-family: Arial, sans-serif;

  font-size: 1.8rem;

  font-weight: bold;

  cursor: pointer;

}


.hero-main {

  height: calc(100% - 90px);

  display: flex;

  align-items: center;

  padding-top: 100px;
}



.hero-center-wrapper {

  width: 100%;

  max-width: 1440px;

  margin: 0 auto;

  box-sizing: border-box;

}



.hero-layout {

  display: grid;

  grid-template-columns: 540px 1fr;

  column-gap: 20px;

  justify-content: center;

  align-items: center;

  width: 100%;

  padding-left: 140px;

  padding-right: 140px;

  box-sizing: border-box;

}



.hero-image-side {

  display: flex;

  justify-content: flex-start;

}

.devices-preview {

  width: 100%;

  max-width: 540px;

  height: auto;

  display: block;

}



.hero-text-side {

  color: #ffffff;

  max-width: 600px;

}

.main-title {

  font-family: 'Arial Black', Arial, sans-serif;

  font-size: clamp(28px, 3.5vw, 48px);

  line-height: 1.15;

  font-weight: 900;

  margin-bottom: 25px;

}



.description {

  font-family: Arial, sans-serif;

  font-size: clamp(14px, 1.2vw, 18px);

  line-height: 1.5;

  margin-bottom: 40px;

  opacity: 0.9;

}


.actions {

  display: flex;

  gap: 20px;

}



.base-btn {

  font-size: 1.1rem;

  cursor: pointer;

  font-weight: bold;

  font-family: Arial, sans-serif;

  transition: all 0.25s ease;

  box-sizing: border-box;

  text-decoration: none;

  display: inline-flex;

  align-items: center;

  justify-content: center;

  text-align: center;

}



.btn-fill {

  padding: 20px 45px;

  border-radius: 8px;

  background-color: #ffffff;

  color: #b80c14;

  border: 2px solid #ffffff;

}



.btn-fill:hover {

  background-color: transparent;

  color: #ffffff;

}



.btn-stroke {

  padding: 20px 45px;

  border-radius: 8px;

  background-color: transparent;

  color: #ffffff;

  border: 2px solid #ffffff;

}



.btn-stroke:hover {

  background-color: #ffffff;

  color: #b80c14;

}

@media (max-width: 1400px) {

  .hero-layout { gap: 50px; padding: 0 40px; }

  .header-container { padding: 0 40px; }

}



@media (max-width: 1100px) {

  .hero-layout { grid-template-columns: 1fr; gap: 40px; padding: 0 40px; text-align: center; }

  .hero-image-side { order: 2; justify-content: center; }

  .hero-text-side { max-width: 100%; margin: 0 auto; }

}



@media (max-width: 992px) {

  .hero-screen { min-height: auto; padding-bottom: 60px; }
  .hero-layout { gap: 30px; padding: 0 20px; }
  .header-container { padding: 0 20px; }
  .nav-desktop { display: none; }
  .burger-trigger { display: flex; }

}


@media (max-width: 576px) {

  .hero-screen { padding-bottom: 40px; }
  .header-container { padding: 0 15px; }
  .hero-layout { padding: 0 15px; gap: 20px; }
  .logo { gap: 10px; }
  .logo-icon { height: 35px; }
  .logo-name { font-size: 1.1rem; }
  .logo-desc { font-size: 0.65rem; }
  .main-title {
    font-size: 26px;
    margin-bottom: 15px;
  }

  .description {
    font-size: 14px;
    margin-bottom: 25px;
  }

  .actions {

    flex-direction: column;

    gap: 12px;

  }

  .base-btn {

    width: 100%;

    padding: 16px 20px;

    font-size: 1rem;

  }

}

</style>

