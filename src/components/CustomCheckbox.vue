<script setup>
defineProps({
  modelValue: {
    type: Boolean,
    default: false
  },
  text: {
    type: String,
    required: true
  }
})

defineEmits(['update:modelValue'])
</script>

<template>
  <label class="check-item">
    <input
        type="checkbox"
        :checked="modelValue"
        @change="$emit('update:modelValue', $event.target.checked)"
    />
    <span class="custom-box"></span>
    <span class="check-text">{{ text }}</span>
    <span class="hint-icon">?</span>
  </label>
</template>

<style scoped>
.check-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  cursor: pointer;
  position: relative;
  padding-right: 25px;
  font-family: Arial, sans-serif;
  user-select: none;
}

.check-item input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.custom-box {
  width: 16px;
  height: 16px;
  border: 1px solid #555;
  background-color: transparent;
  flex-shrink: 0;
  margin-top: 2px;
  transition: all 0.2s;
}

.check-item input:checked ~ .custom-box {
  background-color: #a6121a;
  border-color: #a6121a;
}

.check-text {
  color: #d1d1d1;
  font-size: 0.9rem;
  line-height: 1.4;
  transition: color 0.2s;
}

.check-item:hover .check-text {
  color: #ffffff;
}

.hint-icon {
  width: 14px;
  height: 14px;
  background-color: #444;
  color: #999;
  border-radius: 50%;
  font-size: 0.7rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  margin-left: auto;
  flex-shrink: 0;
}
</style>