<script setup>
import { ref, watch } from 'vue'
import BaseButton from './BaseButton.vue'

const props = defineProps({
  isOpen: {
    type: Boolean,
    required: true
  }
})

const emit = defineEmits(['close'])

const name = ref('')
const phone = ref('')
const selectedService = ref('Аудит сайта')
const isAgreed = ref(false)

// Флаги ошибок для каждого поля (вместо браузерных пузырей)
const errors = ref({
  name: false,
  phone: false,
  isAgreed: false
})

const services = [
  'Аудит сайта',
  'Разработка и программирование',
  'Комплексное продвижение (SEO & SMM)',
  'Контекстная и таргетированная реклама'
]

const handlePhoneInput = (event) => {
  let input = event.target.value
  let digits = input.replace(/\D/g, '')

  if (digits.startsWith('7') || digits.startsWith('8')) {
    digits = digits.substring(1)
  }

  digits = digits.substring(0, 10)

  let formatted = '+7 '
  if (digits.length > 0) {
    formatted += '(' + digits.substring(0, 3)
  }
  if (digits.length >= 3) {
    formatted += ') ' + digits.substring(3, 6)
  }
  if (digits.length >= 6) {
    formatted += '-' + digits.substring(6, 8)
  }
  if (digits.length >= 8) {
    formatted += '-' + digits.substring(8, 10)
  }

  phone.value = formatted

  if (formatted.length === 18) {
    errors.value.phone = false
  }
}

watch(name, (newVal) => {
  if (newVal.trim()) errors.value.name = false
})
watch(isAgreed, (newVal) => {
  if (newVal) errors.value.isAgreed = false
})

const handleFormSubmit = () => {
  errors.value.name = !name.value.trim()
  errors.value.phone = phone.value.length < 18
  errors.value.isAgreed = !isAgreed.value

  if (errors.value.name || errors.value.phone || errors.value.isAgreed) {
    return
  }

  alert(`Заявка успешно отправлена!\nИмя: ${name.value}\nТелефон: ${phone.value}\nУслуга: ${selectedService.value}`)

  name.value = ''
  phone.value = ''
  selectedService.value = 'Аудит сайта'
  isAgreed.value = false
  emit('close')
}
</script>

<template>
  <Transition name="modal-fade">
    <div v-if="isOpen" class="modal-overlay" @click.self="emit('close')">
      <div class="modal-window">
        <button class="modal-close-x" @click="emit('close')">&times;</button>

        <form @submit.prevent="handleFormSubmit" class="modal-form" novalidate>

          <div class="input-field">
            <input
                v-model="name"
                type="text"
                placeholder="Имя"
                :class="{ 'input-error': errors.name }"
            />
          </div>

          <div class="input-field">
            <input
                :value="phone"
                @input="handlePhoneInput"
                type="tel"
                placeholder="Номер телефона"
                :class="{ 'input-error': errors.phone }"
            />
          </div>

          <div class="select-field">
            <label class="select-title">Выберите услугу</label>
            <div class="select-wrapper">
              <select v-model="selectedService">
                <option v-for="service in services" :key="service" :value="service">
                  {{ service }}
                </option>
              </select>
              <span class="select-arrow"></span>
            </div>
          </div>

          <label class="agreement-label">
            <input
                type="checkbox"
                v-model="isAgreed"
            />
            <span class="circle-checkbox" :class="{ 'checkbox-error': errors.isAgreed }"></span>
            <span class="agreement-text">
              Согласие на обработку персональных данных с целью обработки запроса.
              С условиями Политики и Согласия ознакомлен.
            </span>
          </label>

          <BaseButton variant="modal-submit" type="submit">Отправить заявку</BaseButton>

        </form>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 3000;
}

.modal-window {
  background-color: #ffffff;
  border: 2px solid #a62b3e;
  border-radius: 24px;
  width: 100%;
  max-width: 540px;
  padding: 50px 45px;
  box-sizing: border-box;
  position: relative;
  box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
}

.modal-close-x {
  position: absolute;
  top: 15px;
  right: 20px;
  background: none;
  border: none;
  font-size: 2rem;
  color: #a62b3e;
  cursor: pointer;
  line-height: 1;
}

.modal-form {
  display: flex;
  flex-direction: column;
  gap: 25px;
}

/* Поля ввода */
.input-field input {
  width: 100%;
  padding: 18px 20px;
  border: 1.5px solid #a62b3e;
  border-radius: 12px;
  font-size: 1.05rem;
  color: #333333;
  outline: none;
  box-sizing: border-box;
  font-family: Arial, sans-serif;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}
.input-field input::placeholder {
  color: #b5b5b5;
}

.input-field input.input-error {
  border-color: #ff0000 !important;
  box-shadow: 0 0 5px rgba(255, 0, 0, 0.3);
}

.select-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.select-title {
  font-family: Arial, sans-serif;
  color: #8c1c2b;
  font-size: 1.15rem;
  font-weight: bold;
}
.select-wrapper {
  position: relative;
  width: 100%;
}
.select-wrapper select {
  width: 100%;
  padding: 18px 20px;
  border: 1.5px solid #a62b3e;
  border-radius: 12px;
  font-size: 1.05rem;
  color: #333333;
  background-color: #ffffff;
  outline: none;
  appearance: none;
  -webkit-appearance: none;
  cursor: pointer;
  font-family: Arial, sans-serif;
}

.select-arrow {
  position: absolute;
  right: 22px;
  top: 50%;
  transform: translateY(-30%) rotate(45deg);
  width: 10px;
  height: 10px;
  border-right: 3px solid #a62b3e;
  border-bottom: 3px solid #a62b3e;
  pointer-events: none;
}

.agreement-label {
  display: flex;
  align-items: flex-start;
  gap: 15px;
  cursor: pointer;
  user-select: none;
  margin-top: 5px;
}
.agreement-label input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}
.circle-checkbox {
  width: 24px;
  height: 24px;
  border: 2px solid #a62b3e;
  border-radius: 50%; /* Строгий круг */
  display: inline-block;
  flex-shrink: 0;
  position: relative;
  transition: background-color 0.2s, border-color 0.2s;
}

.circle-checkbox.checkbox-error {
  border-color: #ff0000 !important;
  box-shadow: 0 0 5px rgba(255, 0, 0, 0.3);
}

.agreement-label input:checked ~ .circle-checkbox {
  background-color: #a62b3e;
  border-color: #a62b3e !important;
}
.agreement-label input:checked ~ .circle-checkbox::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background-color: #ffffff;
  border-radius: 50%;
}

.agreement-text {
  font-family: Arial, sans-serif;
  font-size: 0.85rem;
  color: #555555;
  line-height: 1.4;
}

.modal-fade-enter-active, .modal-fade-leave-active {
  transition: opacity 0.25s ease;
}
.modal-fade-enter-from, .modal-fade-leave-to {
  opacity: 0;
}
</style>