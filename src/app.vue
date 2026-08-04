<template>
  <div id="app">
    <!-- Глобальный хедер -->


    <!-- Основной контент с анимацией переходов -->
    <main>
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <!-- Глобальный футер -->

  </div>
</template>

<script setup>
import AppHeader from './components/AppHeader.vue';
import AppFooter from './components/AppFooter.vue';
</script>

<style>
/* Сбрасываем стандартные отступы */
body {
  margin: 0;
  padding: 0;
  font-family: Arial, sans-serif;
  background-color: #fff; /* Или твой основной цвет фона */
}

/* Обертка для контента, чтобы футер прижимался к низу при малой высоте страниц */
#app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

main {
  flex: 1; /* Основной контент занимает всё свободное пространство */
}

/* Плавный переход между страницами */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>