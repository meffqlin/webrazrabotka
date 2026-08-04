<script setup>
import { ref } from 'vue'

defineProps({
  title: String,
  description: String,
  iconSrc: String,
  link: String
})

const isHovered = ref(false)
</script>

<template>
  <div
      class="service-card"
      @mouseenter="isHovered = true"
      @mouseleave="isHovered = false"
  >
    <div class="content-box">
      <h3 class="card-title" :class="{ 'text-white': isHovered }">{{ title }}</h3>

      <div class="card-body" v-show="!isHovered">
        <p class="card-desc">{{ description }}</p>
        <div class="icon-box">
          <img :src="iconSrc" alt="иконка" class="card-icon" />
        </div>
      </div>

      <div class="btn-box" v-show="isHovered">
        <a :href="link" class="more-btn">Подробнее</a>
      </div>
    </div>
  </div>
</template>



<style scoped>
.service-card {
  background: #ffffff;
  border: 2px solid #a62b3e;
  border-radius: 20px;
  padding: 30px 25px;
  display: flex;
  flex-direction: column;
  transition: all 0.3s ease;
  min-height: 320px;
}

.service-card:hover {
  background: #a62b3e;
}

.card-title {
  color: #a62b3e;
  font-size: 20px;
  font-weight: bold;
  margin-bottom: 20px;
  transition: color 0.3s ease;
  font-family: 'Arial Black', Arial, sans-serif;
}

.text-white { color: #ffffff !important; }

.card-body {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.card-desc {
  color: #333;
  font-size: 15px;
  line-height: 1.4;
  margin-bottom: 20px;
  font-family: 'Arial', Arial, sans-serif;
}

.icon-box {
  display: flex;
  justify-content: right;
  margin: 0px 15px;
  transition: all 0.3s ease;
}

.icon-box img {
  width: 100px;
  height: 100px;
  object-fit: contain;
  transition: filter 0.3s ease;
}

.more-btn {
  padding: 15px 30px;
  background: #ffffff;
  color: #a62b3e;
  border-radius: 8px;
  text-decoration: none;
  font-weight: bold;
  font-family: 'Arial', Arial, sans-serif;
}

.btn-box {
  padding-top: 20px;
}
@media (max-width: 600px) {
  .service-card {
    min-height: auto;
    padding: 20px;
  }

  .icon-box img {
    width: 80px;
    height: 80px;
  }
}
</style>