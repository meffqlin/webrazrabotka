<script setup>
defineProps({
  variant: {
    type: String,
    default: 'fill' // 'fill', 'stroke', 'modal-submit'
  },
  type: {
    type: String,
    default: 'button'
  }
})
</script>

<template>
  <button :type="type" :class="['base-btn', `btn-${variant}`]">
    <slot></slot>
  </button>
</template>

<style scoped>
.base-btn {
  font-size: 1.1rem;
  cursor: pointer;
  font-weight: bold;
  font-family: Arial, sans-serif;
  transition: all 0.25s ease;
  box-sizing: border-box;
}

/* Белая кнопка для баннера */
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

/* Прозрачная кнопка для баннера */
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

/* Бордовая кнопка из макета модалки */
.btn-modal-submit {
  background-color: #a62b3e;
  color: #ffffff;
  border: none;
  border-radius: 12px;
  padding: 22px;
  font-size: 1.2rem;
  width: 100%;
  letter-spacing: 1px;
  font-weight: 700;
  text-transform: uppercase;
}
.btn-modal-submit:hover {
  background-color: #8c2232;
}
</style>