<template>
  <div class="textarea-wrapper">
    <label v-if="label" class="textarea-label">{{ label }}</label>
    <textarea
      v-bind="$attrs"
      :value="modelValue"
      :placeholder="placeholder"
      :required="required"
      :rows="rows"
      class="textarea-field"
      @input="$emit('update:modelValue', ($event.target as HTMLTextAreaElement).value)"
      @focus="focused = true"
      @blur="focused = false"
    ></textarea>
    <div class="textarea-underline" :class="{ 'is-focused': focused }"></div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

defineProps<{
  modelValue?: string;
  label?: string;
  placeholder?: string;
  required?: boolean;
  rows?: number;
}>();

defineEmits(['update:modelValue']);

defineOptions({
  inheritAttrs: false
});

const focused = ref(false);
</script>

<style scoped>
.textarea-wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: relative;
}

.textarea-label {
  font-size: 12px;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.6);
}

.textarea-field {
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  padding: 8px 0;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.87);
  outline: none;
  resize: vertical;
  font-family: inherit;
  transition: border-color 0.2s ease;
  min-height: 60px;
}

.textarea-field::placeholder {
  color: rgba(0, 0, 0, 0.38);
}

.textarea-field:hover {
  border-bottom-color: rgba(0, 0, 0, 0.3);
}

.textarea-field:focus {
  border-bottom-color: transparent;
}

.textarea-underline {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--accent-color);
  transform: scaleX(0);
  transition: transform 0.2s ease;
}

.textarea-underline.is-focused {
  transform: scaleX(1);
}

@media (prefers-color-scheme: dark) {
  .textarea-label {
    color: rgba(255, 255, 255, 0.6);
  }
  
  .textarea-field {
    color: rgba(255, 255, 255, 0.87);
    border-bottom-color: rgba(255, 255, 255, 0.12);
  }
  
  .textarea-field::placeholder {
    color: rgba(255, 255, 255, 0.38);
  }
  
  .textarea-field:hover {
    border-bottom-color: rgba(255, 255, 255, 0.3);
  }
}
</style>