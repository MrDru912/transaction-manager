<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Transaction } from '../types'
import { cssColor, groupByPeriod, moneyFormatter, useEChart } from '../composables/useCashFlow'
import GranularityMenu from './GranularityMenu.vue'
import type { Granularity } from '../composables/useCashFlow'


const props = defineProps<{ transactions: Transaction[]; currency: string; view: string }>()

const granularity = ref<Granularity>('auto')
const periods = computed(() => groupByPeriod(props.transactions, granularity.value))

// Running total, rounded to 2 decimals
const running = (values: number[]) => {
  let sum = 0
  return values.map(v => Math.round((sum += v) * 100) / 100)
}

const el = useEChart(() => {
  const p = periods.value
  const line = (name: string, data: number[], color: string) => ({
    name,
    type: 'line' as const,
    data,
    symbolSize: 8,
    lineStyle: { width: 2 },
    itemStyle: { color },
    areaStyle: { opacity: 0.08 },
  })

  const income = line('Income', running(p.map(x => x.income)), cssColor('--success-color', '#2e7d32'))
  const expense = line('Expenses', running(p.map(x => x.expense)), cssColor('--err-color', '#c62828'))
  const balance = line('Balance', running(p.map(x => x.income - x.expense)), cssColor('--accent-color', '#7C3AED'))

  const series =
    props.view === 'income' ? [income]
    : props.view === 'expense' ? [expense]
    : [balance]

  return {
    title: {
      text: series[0].name,
      left: 16,
      top: 16,
      padding: 0,
      textStyle: { fontSize: 13, fontWeight: 750 },
    },
    legend: { show: false },
    grid: { left: 16, right: 16, top: 56, bottom: 8, containLabel: true },
    tooltip: { trigger: 'axis', valueFormatter: moneyFormatter(props.currency) },
    xAxis: { type: 'category', data: p.map(x => x.label), axisTick: { show: false } },
    yAxis: { type: 'value', splitLine: { lineStyle: { color: '#eee' } } },
    series,
  }
})
</script>

<template>
  <div class="chart-wrap">
    <div ref="el" class="chart"></div>
    <GranularityMenu v-model="granularity" />
  </div>
</template>

<style scoped>
.chart {
  width: 100%;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
}
.chart-wrap {
  position: relative;
  height: 100%;
  min-height: 0;
}
</style>