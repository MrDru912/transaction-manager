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
  border-radius: 4px;
  color: #555555;
  transition: background 0.2s ease, color 0.2s ease;
}

.nav-item:hover {
  background: rgba(124, 58, 237, 0.08);
  color: #7C3AED;
}

.nav-item.active {
  color: #7C3AED;
  background: rgba(124, 58, 237, 0.1);
}
</style>