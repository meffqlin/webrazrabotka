<template>
  <section class="contact-section">
    <div class="container">
      <div class="text-content">
        <h2 class="title">Обсудим ваш проект?</h2>
        <div class="price-list">
          <p class="main-service"><strong>BITRIX - JOOMLA - WORDPRESS</strong><br>Обслуживание от 0 Р.</p>
          <p class="service-item">Сайты от 40.000 Р.</p>
          <p class="service-item">Реклама от 4.500 Р.</p>
          <p class="service-item">iOS, Android от 150.000 Р.</p>
        </div>
      </div>

      <div class="form-card">
        <form @submit.prevent="handleSubmit">
          <input type="text" placeholder="Имя" v-model="form.name" :class="{'error': errors.name}" />
          <input type="text" placeholder="+7 (___) ___-__-__" v-model="form.phone" :class="{'error': errors.phone}" @input="formatPhone" maxlength="18" />

          <label class="select-label">Выберите услугу</label>
          <div class="custom-select-wrapper" @click="isOpen = !isOpen">
            <div class="selected-option">
              {{ selectedLabel }}
              <span class="arrow">▼</span>
            </div>
            <ul v-if="isOpen" class="options-list">
              <li v-for="option in options" :key="option.value" @click="selectOption(option)">
                {{ option.label }}
              </li>
            </ul>
          </div>

          <div class="checkbox-group">
            <input type="checkbox" id="agree" v-model="form.agree" />
            <label for="agree" class="checkbox-label">
              <span class="custom-radio" :class="{'error': errors.agree}"></span>
              <span class="checkbox-text">Согласие на обработку персональных данных с целью обработки запроса. С условиями Политики и Согласия ознакомлен.</span>
            </label>
          </div>

          <button type="submit">ОТПРАВИТЬ ЗАЯВКУ</button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';

const form = reactive({ name: '', phone: '', service: 'audit', agree: false });
const errors = reactive({ name: false, phone: false, agree: false });
const isOpen = ref(false);

const options = [
  { label: 'Аудит сайта', value: 'audit' },
  { label: 'Разработка и программирование', value: 'dev' },
  { label: 'Комплексное продвижение (SEO & SMM)', value: 'seo' },
  { label: 'Контекстная и таргетированная реклама', value: 'ads' }
];

const formatPhone = (e) => {
  let value = e.target.value.replace(/\D/g, '');
  if (value.length > 0) {
    if (value[0] !== '7') value = '7' + value;
    let formatted = '+7 (';
    if (value.length > 1) formatted += value.substring(1, 4);
    if (value.length > 4) formatted += ') ' + value.substring(4, 7);
    if (value.length > 7) formatted += '-' + value.substring(7, 9);
    if (value.length > 9) formatted += '-' + value.substring(9, 11);
    form.phone = formatted;
  } else {
    form.phone = '';
  }
};

const selectedLabel = computed(() => options.find(o => o.value === form.service)?.label);
const selectOption = (option) => { form.service = option.value; isOpen.value = false; };

const handleSubmit = () => {
  errors.name = form.name.trim() === '';
  errors.phone = form.phone.length < 18;
  errors.agree = !form.agree;
  if (!errors.name && !errors.phone && !errors.agree) alert('Отправлено!');
};
</script>

<style scoped>
.contact-section { font-family: Arial, sans-serif; padding: 80px 20px; background: url("/src/assets/images/bg.png") center/cover; color: white; }
.container { max-width: 1100px; margin: 0 auto; display: flex; align-items: center; justify-content: space-between; gap: 40px; }
.text-content { padding-left: 20px; }
.title { font-weight: 900; font-size: 42px; margin-bottom: 25px; }
.price-list { font-size: 28px; color: #e0e0e0; margin-top: 20px; line-height: 1.4; }

.form-card { background: white; padding: 40px; border-radius: 8px; width: 400px; color: #333; box-sizing: border-box; }
input[type="text"] { width: 100%; padding: 12px; margin-bottom: 15px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
input.error { border-color: red !important; }

.checkbox-group { margin-bottom: 25px; }
.checkbox-group input { display: none; }
.checkbox-label { display: flex; align-items: flex-start; cursor: pointer; gap: 10px; font-size: 12px; }
.custom-radio {
  display: block;
  width: 14px;
  height: 14px;
  border: 2px solid #a81c2d;
  border-radius: 50%;
  flex-shrink: 0;
  margin-top: 2px;
}
.custom-radio.error { border-color: red; }
input:checked + .checkbox-label .custom-radio { background-color: #a81c2d; box-shadow: inset 0 0 0 3px white; }

.select-label { display: block; font-size: 13px; color: #a81c2d; margin-bottom: 8px; }
.custom-select-wrapper { border: 1px solid #ccc; border-radius: 4px; cursor: pointer; position: relative; margin-bottom: 20px; }
.selected-option { padding: 12px; color: #a81c2d; font-weight: bold; display: flex; justify-content: space-between; }
.options-list { position: absolute; top: 100%; left: 0; right: 0; background: white; border: 1px solid #ccc; list-style: none; padding: 0; z-index: 999; }
.options-list li { padding: 12px; border-bottom: 1px solid #eee; cursor: pointer; }
.options-list li:first-child { background: #888; color: white; }

button { width: 100%; background: #a81c2d; color: white; border: none; padding: 15px; font-weight: bold; cursor: pointer; border-radius: 4px; }

@media (max-width: 768px) {
  .container { flex-direction: column; text-align: center; }
  .text-content { padding-left: 0; margin-bottom: 40px; }
  .form-card { width: 100%; }
}
</style>