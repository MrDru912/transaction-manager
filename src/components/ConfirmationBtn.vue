<template>
  <button
    v-bind="$attrs"
    class="delete-btn"
    :class="{ 'is-pressed': pressed, 'is-confirm-mode': isConfirmMode }"
    :style="computedStyles"
    :title="tooltip"
    @mousedown="pressed = true"
    @mouseup="pressed = false"
    @mouseleave="handleMouseLeave"
    @click="handleClick"
  >
    <span class="btn-content">
      <slot v-if="!isConfirmMode" />
      <slot v-else name="confirm">
        <!-- <v-icon size="large">mdi-delete</v-icon> -->
        {{ props.text || 'Confirm?' }}
      </slot>
    </span>
  </button>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

const props = withDefaults(defineProps<{
  width?: string | number;
  height?: string | number;
  confirmTimeout?: number;
  tooltip?: string;
  color?: string;
  text?: string;
}>(), {
  height: 36,
  confirmTimeout: 3000,
});

const emit = defineEmits(['delete']);

defineOptions({
  inheritAttrs: false
})

const pressed = ref(false);
const isConfirmMode = ref(false);
let confirmTimer: number | null = null;

const computedStyles = computed(() => ({
  height: typeof props.height === 'number' ? `${props.height}px` : props.height,
  width: props.width 
    ? (typeof props.width === 'number' ? `${props.width}px` : props.width)
    : 'fit-content',
  '--btn-color': props.color ?? 'var(--err-color)',
}));

const handleMouseLeave = () => {
  pressed.value = false;
};

const handleClick = () => {
  if (!isConfirmMode.value) {
    isConfirmMode.value = true;
    
    if (confirmTimer) clearTimeout(confirmTimer);
    confirmTimer = window.setTimeout(() => {
      isConfirmMode.value = false;
    }, props.confirmTimeout);
  } else {
    if (confirmTimer) clearTimeout(confirmTimer);
    emit('delete');
    isConfirmMode.value = false;
  }
};
</script>

<style scoped>
.delete-btn {
  --c: var(--btn-color);

  position: relative;
  overflow: hidden;
  padding: 0 10px;
  border-radius: 2px;
  /* background-color: color-mix(in srgb, var(--c) 5%, transparent); */
  color: var(--c);
  font-size: 12px;
  font-weight: 500;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease, color 0.2s ease;

  width: auto;
  min-width: min-content;
  white-space: nowrap;
  transform-origin: center;
}

.delete-btn:hover {
  background-color: color-mix(in srgb, var(--c) 10%, transparent);
  border-color: color-mix(in srgb, var(--c) 50%, transparent);
  transform: scale(1.04);
}

.delete-btn.is-pressed {
  background-color: color-mix(in srgb, var(--c) 15%, transparent);
  transform: scale(0.96);
}

.delete-btn.is-confirm-mode {
  background-color: var(--c);
  border-color: var(--c);
  color: white;
}

.delete-btn.is-confirm-mode:hover {
  background-color: color-mix(in srgb, var(--c) 90%, black);
  transform: scale(1.04);
}

.delete-btn.is-confirm-mode.is-pressed {
  background-color: color-mix(in srgb, var(--c) 80%, black);
  transform: scale(0.96);
}

.btn-content {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

@media (prefers-color-scheme: dark) {
  .delete-btn {
    /* lighter version of the base color */
    --c: color-mix(in srgb, var(--btn-color) 65%, white);
  }

  .delete-btn.is-confirm-mode {
    color: rgba(0, 0, 0, 0.87);
  }
}
</style>