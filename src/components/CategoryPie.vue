<script setup lang="ts">
import { computed } from 'vue'
import BaseChart from './BaseChart.vue'

const props = withDefaults(
  defineProps<{ data: { name: string; value: number }[]; colors?: string[] }>(),
  { colors: () => ['#f94144', '#f3722c', '#FFC300', '#8e44ad',
  '#43aa8b', '#577590', '#90be6d', '#277da1',
  '#DAF7A6', '#f8961e', '#FF5733', '#900C3F',
  '#ffe933', '#76d7c4', '#ca6f1e', '#b2babb', '#f5b7b1', '#a9cce3',
  '#f5b7b1', ] },
)

const option = computed(() => ({
  color: props.colors,
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { bottom: 0 },
  series: [{ type: 'pie', radius: '65%', center: ['50%', '45%'], data: props.data }],
}))
</script>

<template><BaseChart :option="option" /></template>