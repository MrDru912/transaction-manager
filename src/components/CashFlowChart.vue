<script setup lang="ts">
import { computed } from 'vue'
import BaseChart from './BaseChart.vue'

// date as YYYY-MM-DD; expense is a positive number.
const props = withDefaults(
  defineProps<{
    data: { date: string; income: number; expense: number }[]
    openingBalance?: number
  }>(),
  { openingBalance: 0 },
)

const option = computed(() => {
  const rows = [...props.data].sort((a, b) => a.date.localeCompare(b.date))
  let balance = props.openingBalance
  const balances = rows.map(r => (balance += r.income - r.expense))
  return {
    tooltip: { trigger: 'axis' },
    legend: { bottom: 0 },
    grid: { left: 8, right: 8, top: 16, bottom: 40, containLabel: true },
    xAxis: { type: 'category', data: rows.map(r => r.date) },
    yAxis: { type: 'value' },
    series: [
      { name: 'Income', type: 'bar', stack: 'flow', color: '#2e8b57', data: rows.map(r => r.income) },
      { name: 'Expense', type: 'bar', stack: 'flow', color: '#c0453b', data: rows.map(r => -r.expense) },
      { name: 'Balance', type: 'line', color: '#2f5fb3', data: balances },
    ],
  }
})
</script>

<template><BaseChart :option="option" /></template>