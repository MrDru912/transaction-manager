<template>
  <div class="input-wrapper">
    <label v-if="label" class="input-label">{{ label }}</label>
    <div class="input-control">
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
        :class="{ 'has-append': $slots.append }"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @focus="focused = true"
        @blur="focused = false"
      />
      <div v-if="$slots.append" class="input-append">
        <slot name="append" />
      </div>
    </div>
    <div class="input-underline" :class="{ 'is-focused': focused }"></div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  modelValue?: string | number;
  type?: 'text' | 'number' | 'date' | 'email' | 'password';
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

.input-control {
  position: relative;
  width: 100%;
  min-width: 0;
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

.input-field.has-append {
  padding-right: 36px;
}

.input-append {
  position: absolute;
  top: 50%;
  right: 0;
  transform: translateY(-50%);
  display: flex;
  align-items: center;
  padding-right: 10px;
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