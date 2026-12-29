<template>
  <button class="nav-item" :class="{ active }" @click="$emit('click')">
    <v-icon>{{ icon }}</v-icon>
    <span>{{ label }}</span>
  </button>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  label: string
  active?: boolean
}>()

defineEmits(['click'])
</script>

<style scoped>
.nav-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 16px;
  border: none;
  background: transparent;
  cursor: pointer;
  border-radius: 2px;
  color: var(--grey);
  position: relative;
  transition: background 0.2s ease, color 0.2s ease;
}

.nav-item::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  left: 0;
  width: 5px;
  background: var(--accent-color);
  border-radius: 0 2px 2px 0;
  transform: scaleY(0);
  transition: transform 0.2s ease;
}

.nav-item:hover {
  background: color-mix(in srgb, #64748b 5%, transparent);
}

.nav-item.active {
  color: var(--accent-color);
  background: var(--accent-bg-color);
}

.nav-item.active::before {
  transform: scaleY(1);
}

.nav-item:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: -2px;
}
</style>