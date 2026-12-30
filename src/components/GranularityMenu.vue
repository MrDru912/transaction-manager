<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import type { Granularity } from '../composables/useCashFlow'

const model = defineModel<Granularity>({ required: true })
const open = ref(false)
const root = ref<HTMLDivElement>()
const options: Granularity[] = ['auto', 'day', 'month', 'year']

const choose = (value: Granularity) => {
  model.value = value
  open.value = false
}

const closeOutside = (e: PointerEvent) => {
  if (!root.value?.contains(e.target as Node)) open.value = false
}
onMounted(() => document.addEventListener('pointerdown', closeOutside))
onBeforeUnmount(() => document.removeEventListener('pointerdown', closeOutside))
</script>

<template>
  <div ref="root" class="menu" @keydown.esc="open = false">
    <button type="button" class="dots" aria-label="Chart settings" :aria-expanded="open" @click="open = !open">⋮</button>
    <div v-if="open" class="list">
      <button v-for="o in options" :key="o" type="button" :class="{ active: model === o }" @click="choose(o)">
        {{ o }}
      </button>
    </div>
  </div>
</template>

<style scoped>
.menu { position: absolute; top: 8px; right: 8px; z-index: 2; }

button {
  border: 0;
  background: #fff;
  color: #555;
  font: inherit;
  font-size: 13px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.dots {
  width: 30px;
  height: 30px;
  border: 1px solid #ddd;
  border-radius: 2px;
  font-size: 18px;
}

.list {
  position: absolute;
  top: 34px;
  right: 0;
  min-width: 110px;
  background: #fff;
  border: 1px solid #ddd;
  border-radius: 2px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgb(0 0 0 / 10%);
}

.list button {
  display: block;
  width: 100%;
  padding: 6px 14px;
  text-align: left;
  text-transform: capitalize;
}

.list button + button { border-top: 1px solid #ddd; }

button:hover {
  background: var(--accent-bg-color);
  color: var(--accent-color);
}

.dots[aria-expanded='true'],
.list button.active {
  background: var(--accent-color);
  color: #fff;
}

button:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: -2px;
}
</style>