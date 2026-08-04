<template>
  <header class="main-header">
    <div class="container header-content">
      <router-link to="/" class="logo">
        <img src="/src/assets/icons/logo.png" alt="ВЕБРАЗРАБОТКА" class="logo-img">
        <div class="logo-text">
          <span class="logo-sub">агентство интернет-маркетинга</span>
          <span class="logo-main">ВЕБРАЗРАБОТКА</span>
        </div>
      </router-link>

      <nav class="nav-desktop">
        <router-link to="/about" class="nav-item">о нас</router-link>
        <router-link to="/portfolio" class="nav-item">портфолио</router-link>
        <router-link to="/calc" class="nav-item">калькулятор</router-link>
        <router-link to="/contacts" class="nav-item">контакты</router-link>
      </nav>

      <button class="burger-trigger" :class="{ 'is-active': isBurgerOpen }" @click="isBurgerOpen = !isBurgerOpen">
        <span class="burger-line"></span>
        <span class="burger-line"></span>
        <span class="burger-line"></span>
      </button>
    </div>

    <Transition name="slide-menu">
      <div v-if="isBurgerOpen" class="mobile-menu">
        <router-link to="/about" class="mobile-nav-item" @click="isBurgerOpen = false">о нас</router-link>
        <router-link to="/portfolio" class="mobile-nav-item" @click="isBurgerOpen = false">портфолио</router-link>
        <router-link to="/calc" class="mobile-nav-item" @click="isBurgerOpen = false">калькулятор</router-link>
        <router-link to="/contacts" class="mobile-nav-item" @click="isBurgerOpen = false">контакты</router-link>
      </div>
    </Transition>
  </header>
</template>

<script setup>
import { ref } from 'vue';
const isBurgerOpen = ref(false);
</script>

<style scoped>
.main-header { background: #A62B3E; padding: 15px 0; position: sticky; top: 0; z-index: 1000; }
.header-content { display: flex; justify-content: space-between; align-items: center; max-width: 1200px; margin: 0 auto; padding: 0 20px; }

.logo { display: flex; align-items: center; gap: 15px; text-decoration: none; color: white; }
.logo-img { height: 50px; }
.logo-text { display: flex; flex-direction: column; }
.logo-sub { font-size: 0.7rem; text-transform: uppercase; }
.logo-main { font-weight: bold; font-size: 1.2rem; }

.nav-desktop { display: flex; gap: 30px; }
.nav-item {
  color: #ffffff;
  text-decoration: none;
  font-family: Arial, sans-serif;
  font-size: 1rem;
  position: relative;
  padding-bottom: 6px;
  cursor: pointer;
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

.nav-item:hover::after {
  transform: scaleX(1);
}


.nav-item.router-link-active::after {
  transform: scaleX(1);
}

.burger-trigger { display: none; flex-direction: column; gap: 6px; background: none; border: none; cursor: pointer; }
.burger-line { width: 30px; height: 3px; background: white; transition: 0.3s; }

@media (max-width: 768px) {
  .nav-desktop { display: none; }
  .burger-trigger { display: flex; }
  .mobile-menu { position: absolute; top: 100%; left: 0; width: 100%; background: #A62B3E; display: flex; flex-direction: column; padding: 20px; }
  .mobile-nav-item { color: white; text-decoration: none; padding: 10px 0; }
}
</style>