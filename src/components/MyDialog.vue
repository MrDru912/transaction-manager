<!-- MyDialog.vue -->
<template>
  <Transition name="dialog">
    <div 
      v-if="modelValue" 
      class="dialog-backdrop"
      :class="{ 'no-backdrop': nested }"
      @click="close"
    >
      <div class="dialog-content" @click.stop>
        <slot />
      </div>
    </div>
  </Transition>
</template>

<script setup lang="ts">
const props = defineProps<{
  modelValue: boolean;
  nested?: boolean; // Add this prop
}>();

const emit = defineEmits(['update:modelValue']);

const close = () => {
  emit('update:modelValue', false);
};
</script>

<style scoped>
.dialog-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.dialog-backdrop.no-backdrop {
  background: transparent;
}

.dialog-content {
  /* Animation styles */
}

.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.2s ease;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}

.dialog-enter-active .dialog-content,
.dialog-leave-active .dialog-content {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.dialog-enter-from .dialog-content,
.dialog-leave-to .dialog-content {
  opacity: 0;
  transform: scale(0.95);
}
</style>