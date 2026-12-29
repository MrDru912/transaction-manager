<script setup lang="ts">
import { computed } from 'vue'
import MyChip from './MyChip.vue'

const props = withDefaults(
  defineProps<{
    title: string
    value: number
    currency: string
    color?: string
    locale?: string
    sign?: '+' | '-'
  }>(),
  {
    color: '#333',
    locale: 'en-GB',
  },
)

const formatted = computed(() => {
  const number = new Intl.NumberFormat(props.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(Math.abs(props.value))

  const sign = props.value === 0 ? '' : props.value < 0 ? '-' : props.sign ?? ''

  return `${sign}${number} ${props.currency}`
})
</script>

<!-- <template>
  <div class="number-card">
    <span class="title">{{ title }}</span>
    <MyChip :label="formatted" :color="color" />
  </div>
</template> -->
<template>
  <div class="number-card" :style="{ '--tone': color }">
    <span class="title">{{ title }}</span>
    <strong class="value">{{ formatted }}</strong>
  </div>
</template>

<style scoped>
.number-card {
  display: flex;
  flex-direction: column;
  justify-content: center;
  background: color-mix(in srgb, var(--tone) 12%, white);
  color: color-mix(in srgb, var(--tone) 70%, black);
  border-radius: 8px;
}

.title { font-size: 13px; font-weight: 600; }
.value { font-size:20px; font-weight: 750; white-space: nowrap; }
</style>