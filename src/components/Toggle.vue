<!-- Toggle.vue -->
<script setup lang="ts">
withDefaults(
  defineProps<{
    options: { label: string; value: string }[]
    color?: string
  }>(),
  { color: 'var(--accent-color)' },
)

const model = defineModel<string>({ required: true })
</script>

<template>
  <div class="my-toggle" role="group" :style="{ '--toggle-color': color }">
    <button
      v-for="o in options"
      :key="o.value"
      type="button"
      :class="{ active: model === o.value }"
      :aria-pressed="model === o.value"
      @click="model = o.value"
    >
      {{ o.label }}
    </button>
  </div>
</template>

<style scoped>
.my-toggle {
  display: inline-flex;
  height: 30px;
  border: 1px solid #ddd;
  border-radius: 2px;
  overflow: hidden;
}

button {
  padding: 0 14px;
  border: 0;
  background: #fff;
  color: #555;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

button + button {
  border-left: 1px solid #ddd;
}

button:hover {
  background: var(--accent-bg-color);
  color: var(--accent-color);
}

button:active {
  background: color-mix(in srgb, var(--toggle-color) 20%, white);
}

button.active {
  background: var(--accent-color);
  color: white;
}

button:focus-visible {
  outline: 2px solid var(--toggle-color);
  outline-offset: -2px;
}
</style>