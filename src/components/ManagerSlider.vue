<template>
  <section class="managers-slider">
    <h2 class="title">ВАШ ПЕРСОНАЛЬНЫЙ МЕНЕДЖЕР</h2>

    <div class="slider-wrapper">
      <button class="arrow-btn left" @click="scrollSlider(-280)">←</button>

      <div class="cards-container" ref="slider">
        <div v-for="manager in managers" :key="manager.id" class="manager-card">
          <div class="photo-box">
            <img :src="`/src/assets/images/${manager.photo}`" :alt="manager.name" />
          </div>
          <h3>{{ manager.name }}</h3>
          <p class="role">{{ manager.role }}</p>

          <div class="contacts">
            <div class="contact-item">
              <img src="/src/assets/icons/phone-icon.png" class="icon" alt="phone" />
              <span>{{ manager.phone }}</span>
            </div>
            <div class="contact-item">
              <img src="/src/assets/icons/email-icon.png" class="icon" alt="email" />
              <span>{{ manager.email }}</span>
            </div>
          </div>
        </div>
      </div>

      <button class="arrow-btn right" @click="scrollSlider(280)">→</button>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const slider = ref(null)

const managers = [
  { id: 1, name: 'Алёна', role: 'менеджер', phone: '79081670603', email: 'alena@webrazrabotka.ru', photo: 'woman1.png' },
  { id: 2, name: 'Светлана', role: 'менеджер', phone: '79103884549', email: 'sveta@webrazrabotka.ru', photo: 'woman2.png' },
  { id: 3, name: 'Маргарита', role: 'менеджер', phone: '79081612062', email: 'rita@webrazrabotka.ru', photo: 'woman3.png' },
  { id: 4, name: 'Юлия', role: 'менеджер', phone: '+79082318418', email: 'julia@webrazrabotka.ru', photo: 'woman4.png' },
  { id: 5, name: 'Кристина', role: 'менеджер', phone: '+79990793009', email: 'kristina@webrazrabotka.ru', photo: 'woman5.png' }
]

const scrollSlider = (offset) => {
  slider.value.scrollBy({ left: offset, behavior: 'smooth' })
}
</script>

<style scoped>
.managers-slider { padding: 60px 20px; text-align: center; font-family: Arial, sans-serif; }
.title { color: #a62b3e; margin-bottom: 40px; font-size: 32px; font-weight: bold; }

.slider-wrapper { display: flex; align-items: center; justify-content: center; gap: 20px; position: relative; }

.cards-container {
  display: flex; gap: 30px; overflow-x: auto;
  scroll-snap-type: x mandatory; padding: 10px 0;
  width: 100%; max-width: 900px;
  scrollbar-width: none;
}
.cards-container::-webkit-scrollbar { display: none; }

.manager-card {
  scroll-snap-align: center; flex-shrink: 0;
  border: 1px solid #a62b3e; padding: 25px; border-radius: 20px;
  width: 250px; background: white;
}

.photo-box { width: 120px; height: 120px; border-radius: 50%; overflow: hidden; margin: 0 auto 15px; }
.photo-box img { width: 100%; height: 100%; object-fit: cover; }

h3 { color: #a62b3e; font-size: 20px; margin: 10px 0; }
.role { color: #545454; font-size: 14px; margin-bottom: 15px; }
.contacts { font-size: 13px; color: black; text-align: left; padding-left: 15px; }
.contact-item { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }

.icon { width: 16px; filter: sepia(100%) hue-rotate(310deg) saturate(300%); }

.arrow-btn {
  background: white; border: 1px solid #a62b3e; border-radius: 50%;
  width: 50px; height: 50px; cursor: pointer; color: #a62b3e;
  font-size: 20px; flex-shrink: 0; transition: 0.3s;
}

@media (max-width: 768px) {
  .arrow-btn { display: none; }
  .manager-card { width: 200px; padding: 15px; }
  .photo-box { width: 90px; height: 90px; }
  h3 { color: #a62b3e; font-size: 18px; margin: 10px 0; }
  .role { color: #545454; font-size: 12px; margin-bottom: 15px; }
  .contacts { font-size: 11px; color: black; text-align: left; padding-left: 15px; }
  .contact-item { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; }
}
</style>