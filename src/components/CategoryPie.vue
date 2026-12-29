<script setup lang="ts">
import { computed } from 'vue'
import BaseChart from './BaseChart.vue'

const props = withDefaults(
  defineProps<{ data: { name: string; value: number }[]; colors?: string[] }>(),
  // { colors: () => ['#f94144', '#f3722c', '#FFC300', '#8e44ad',
  // '#43aa8b', '#577590', '#90be6d', '#277da1',
  // '#DAF7A6', '#f8961e', '#FF5733', '#900C3F',
  // '#ffe933', '#76d7c4', '#ca6f1e', '#b2babb', '#f5b7b1', '#a9cce3',
  // '#f5b7b1', ] },
  {
  colors: () => [
    '#7C3AED', // Accent purple
    '#C9B6E4', // Lavender
    '#D8B4D8', // Mauve
    '#E8C9E8', // Lilac
    '#F6B8C8', // Rose
    '#F5B7B1', // Pink
    '#F3AFA6', // Coral
    '#F8C4A0', // Peach
    '#F6A878', // Orange
    '#FFD6A5', // Apricot
    '#F6D6A8', // Gold
    '#FFE5A0', // Yellow
    '#EAD5C0', // Sand
    '#B9CDE5', // Blue
    '#C5DED1'  // Mint
  ]
}
)

const option = computed(() => ({
  color: props.colors,
  title: { text: 'Distribution', left: 8, top: 16, textStyle: { fontSize: 14, fontWeight: 750 } },
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { bottom: 0 },
  series: [{ type: 'pie', radius: '60%', center: ['50%', '55%'], data: props.data }],
}))
</script>

<template><BaseChart :option="option" /></template>