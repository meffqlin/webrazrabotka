<template>
  <div v-if="isOpen" class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-window">
      <button class="modal-close-x" @click="$emit('close')">&times;</button>

      <h3>{{ modalConfig[type]?.title }}</h3>

      <form @submit.prevent="submitForm" novalidate>
        <input
            v-model="formData.name"
            placeholder="Имя"
            :class="{ 'error': errors.name }"
        />
        <input
            v-model="formData.phone"
            placeholder="+7 (___) ___-__-__"
            :class="{ 'error': errors.phone }"
            @input="applyPhoneMask"
        />

        <div class="checklist-container">
          <p class="label">Выберите услуги:</p>
          <div v-for="(items, category) in modalConfig[type]?.items" :key="category" class="group">
            <h4 class="category-title">{{ category }}</h4>
            <label v-for="item in items" :key="item" class="check-item">
              <input type="checkbox" :value="item" v-model="formData.selectedItems">
              <span class="custom-checkbox"></span>
              {{ item }}
            </label>
          </div>
        </div>

        <button type="submit" class="submit-btn">ОТПРАВИТЬ ЗАЯВКУ</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { reactive } from 'vue'

const props = defineProps(['isOpen', 'type'])
const emit = defineEmits(['close'])

const formData = reactive({ name: '', phone: '', selectedItems: [] })
const errors = reactive({ name: false, phone: false })

const modalConfig = {
  small: {
    title: 'Для малого и среднего бизнеса',
    items: {
      'Аналитика': ['Маркетинговый анализ', 'SEO-анализ'],
      'Разработка': ['Лендинг', 'Мобильная версия', 'Редизайн']
    }
  },
  large: {
    title: 'Для крупного бизнеса',
    items: {
      'Системы': ['Интеграция 1С', 'Highload-проекты'],
      'Масштабирование': ['Сабдомены', 'Мобильные приложения']
    }
  }
}

const applyPhoneMask = (e) => {
  let val = e.target.value.replace(/\D/g, '')
  if (val.length > 11) val = val.substring(0, 11)
  formData.phone = val ? `+7 (${val.substring(1,4)}) ${val.substring(4,7)}-${val.substring(7,9)}-${val.substring(9,11)}` : ''
}

const submitForm = () => {
  errors.name = formData.name.trim() === ''
  errors.phone = formData.phone.length < 16

  if (!errors.name && !errors.phone) {
    alert('Заявка отправлена!')
    formData.name = ''; formData.phone = ''; formData.selectedItems = []
    emit('close')
  }
}
</script>

<style scoped>
.modal-overlay { position: fixed; top:0; left:0; width:100%; height:100%; background: rgba(0,0,0,0.5); display:flex; justify-content:center; align-items:center; z-index: 9999; }
.modal-window { background: white; padding: 40px; border-radius: 20px; max-width: 450px; width: 90%; border: 2px solid #a62b3e; position: relative; }
.modal-close-x { position: absolute; top: 15px; right: 20px; border: none; background: none; font-size: 30px; cursor: pointer; color: #a62b3e; }

h3 { color: #a62b3e; margin-bottom: 20px; }
.error { border: 2px solid #ff4d4d !important; }

input { width: 100%; padding: 14px; margin-bottom: 15px; border: 1.5px solid #a62b3e; border-radius: 12px; box-sizing: border-box; }

.checklist-container { margin: 20px 0; max-height: 250px; overflow-y: auto; padding-right: 10px; }
.checklist-container::-webkit-scrollbar { width: 6px; }
.checklist-container::-webkit-scrollbar-thumb { background: #a62b3e; border-radius: 10px; }

.category-title { font-size: 14px; color: #a62b3e; margin: 10px 0 5px; }
.check-item { display: flex; align-items: center; gap: 10px; margin-bottom: 10px; cursor: pointer; }

input[type="checkbox"] { display: none; }
.custom-checkbox { width: 18px; height: 18px; border: 2px solid #a62b3e; border-radius: 4px; display: inline-block; position: relative; }
input[type="checkbox"]:checked + .custom-checkbox { background: #a62b3e; }
input[type="checkbox"]:checked + .custom-checkbox::after { content: '✓'; color: white; position: absolute; left: 3px; top: -2px; font-size: 14px; }

.submit-btn { width: 100%; padding: 15px; background: #a62b3e; color: white; border: none; border-radius: 12px; cursor: pointer; font-weight: bold; }
</style>
