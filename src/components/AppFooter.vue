<template>
  <footer class="footer">
    <div class="footer-container">
      <div class="footer-logo-section">
        <div class="logo-wrapper">
          <img src="@/assets/icons/logo.png" alt="Logo" class="main-logo" />
          <div class="logo-text">
            <p>агентство интернет-маркетинга</p>
            <h3>ВЕБРАЗРАБОТКА</h3>
          </div>
        </div>
        <a href="https://vk.com/webrazrabotka_nn" target="_blank" class="vk-icon">
          <img src="@/assets/icons/vk.png" alt="VK" />
        </a>
      </div>

      <nav class="footer-nav">
        <router-link to="/about">о нас</router-link>
        <router-link to="/portfolio" >портфолио</router-link>
        <router-link to="/calc" >калькулятор</router-link>
        <router-link to="/contacts">контакты</router-link>
      </nav>

      <div class="footer-info">
        <p>Сертифицированное агентство, партнер Яндекс и Google</p>
        <p>© 2006-2025 ООО «ВЕБРАЗРАБОТКА»</p>
        <p>Информация на сайте не является публичной офертой. Актуальные цены уточняйте у менеджеров</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background-color: #A82137;
  color: #fff;
  padding: 40px 20px;
  font-family: 'Arial', Arial, sans-serif;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 40px;
}

.logo-wrapper {
  display: flex;
  align-items: center;
  gap: 15px;
}

.main-logo { width: 100px; }
.logo-text h3 { margin: 0; font-size: 1.5rem; }
.logo-text p { margin: 0; font-size: 0.9rem; }

.vk-icon img { width: 40px; margin-top: 15px; transition: 0.3s; }
.vk-icon:hover img { transform: scale(1.1); }

.footer-nav { display: flex; flex-direction: column; gap: 10px; }
.footer-nav a { color: #fff; text-decoration: none; font-size: 1.1rem; transition: 0.3s; }
.footer-nav a:hover { opacity: 0.7; }

.footer-info {
  max-width: 350px;
  font-weight: 300;
  font-size: 0.85rem;
  line-height: 1.5;
}


@media (max-width: 768px) {
  .footer-container { flex-direction: column; align-items: center; text-align: center; }
  .logo-wrapper { flex-direction: column; }
  .footer-info { max-width: 100%; }
}
</style>
<script setup lang="ts">
</script>