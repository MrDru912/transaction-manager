<template>
  <div class="input-wrapper">
    <label v-if="label" class="input-label">{{ label }}</label>
    <input
      v-bind="$attrs"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :disabled="disabled"
      :min="min"
      :max="max"
      :step="step"
      class="input-field"
      @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      @focus="focused = true"
      @blur="focused = false"
    />
    <div class="input-underline" :class="{ 'is-focused': focused }"></div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  modelValue?: string | number;
  type?: 'text' | 'number' | 'date';
  label?: string;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  min?: string | number;
  max?: string | number;
  step?: string | number;
  backgroundColor?: string;
}>();

defineEmits(['update:modelValue']);

defineOptions({
  inheritAttrs: false
});

const focused = ref(false);
</script>

<style scoped>
.input-wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: relative;
  min-width: 0; /* ADD THIS */
}

.input-label {
  font-size: 12px;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.6);
  transition: color 0.2s ease;
}

.input-field {
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  padding: 8px 0;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.87);
  outline: none;
  transition: border-color 0.2s ease;
  width: 100%; /* ADD THIS */
  min-width: 0; /* ADD THIS */
  box-sizing: border-box; /* ADD THIS */
}

.input-field::placeholder {
  color: rgba(0, 0, 0, 0.38);
}

.input-field:hover {
  border-bottom-color: rgba(0, 0, 0, 0.3);
}

.input-field:focus {
  border-bottom-color: transparent;
}

.input-underline {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--accent-color);
  transform: scaleX(0);
  transition: transform 0.2s ease;
}

.input-underline.is-focused {
  transform: scaleX(1);
}

/* Dark mode */
@media (prefers-color-scheme: dark) {
  .input-label {
    color: rgba(255, 255, 255, 0.6);
  }
  
  .input-field {
    color: rgba(255, 255, 255, 0.87);
    border-bottom-color: rgba(255, 255, 255, 0.12);
  }
  
  .input-field::placeholder {
    color: rgba(255, 255, 255, 0.38);
  }
  
  .input-field:hover {
    border-bottom-color: rgba(255, 255, 255, 0.3);
  }
}
</style>