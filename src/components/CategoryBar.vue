<script setup lang="ts">
import { computed } from 'vue'
import BaseChart from './BaseChart.vue'

// Pass raw amounts; percentages of the total are calculated here.
const props = defineProps<{ data: { name: string; value: number }[] }>()

const option = computed(() => {
  const total = props.data.reduce((sum, d) => sum + d.value, 0)
  return {
    tooltip: { trigger: 'axis', valueFormatter: (v: number) => `${v}%` },
    grid: { left: 8, right: 8, top: 32, bottom: 8, containLabel: true },
    xAxis: { type: 'category', data: props.data.map(d => d.name) },
    yAxis: { type: 'value', axisLabel: { formatter: '{value}%' } },
    series: [{
      type: 'bar',
      data: props.data.map(d => (total ? +((d.value / total) * 100).toFixed(1) : 0)),
      label: { show: true, position: 'top', formatter: '{c}%' },
    }],
  }
})
</script>

<template><BaseChart :option="option" /></template>
