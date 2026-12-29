<script setup lang="ts">
defineProps<{ title: string; options: { label: string; value: string }[] }>()
const model = defineModel<string>({ required: true })
import Toggle from './Toggle.vue'
</script>

<template>
  <div class="section-header">
    <h2>{{ title }}</h2>
    <Toggle v-model="model" :options="options" />
  </div>
</template>

<style scoped>
.section-header { display: flex; justify-content: space-between; align-items: center; gap: 12px; }
h2 { margin: 0; font-size: 16px; font-weight: 750; }
.section-header :deep(.v-btn) {
  text-transform: none;
  letter-spacing: normal;
}
.section-header :deep(.v-btn-group) {
  height: 30px;
}
</style>