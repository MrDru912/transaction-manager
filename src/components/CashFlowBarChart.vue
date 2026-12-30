<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Transaction } from '../types'
import { cssColor, groupByPeriod, moneyFormatter, useEChart } from '../composables/useCashFlow'
import GranularityMenu from './GranularityMenu.vue'
import type { Granularity } from '../composables/useCashFlow'


const props = defineProps<{ transactions: Transaction[]; currency: string }>()

const granularity = ref<Granularity>('auto')
const periods = computed(() => groupByPeriod(props.transactions, granularity.value))

const el = useEChart(() => ({ title: {
    text: 'Cashflow',
    left: 16,
    top: 16,
    padding: 0,
    textStyle: {
      fontSize: 13,
      fontWeight: 750,
    },
  },
  legend: { right: 48, top: 16, padding: 0},
  grid: { left: 16, right: 16, top: 56, bottom: 8, containLabel: true },
  tooltip: {
    trigger: 'axis',
    axisPointer: { type: 'shadow' },
    // Expenses are drawn downwards, but shown as positive amounts
    valueFormatter: v => moneyFormatter(props.currency)(Math.abs(Number(v))),
  },
  xAxis: { type: 'category', data: periods.value.map(p => p.label), axisTick: { show: false } },
  yAxis: { type: 'value', splitLine: { lineStyle: { color: '#eee' } } },
  series: [
    {
      name: 'Income',
      type: 'bar',
      stack: 'flow',
      barMaxWidth: 24,
      data: periods.value.map(p => p.income),
      itemStyle: { color: cssColor('--success-bg-color', '#388e3c'), borderRadius: [4, 4, 0, 0] },
    },
    {
      name: 'Expenses',
      type: 'bar',
      stack: 'flow',
      barMaxWidth: 24,
      data: periods.value.map(p => -p.expense),
      itemStyle: { color: cssColor('--err-bg-color', '#dc2626'), borderRadius: [0, 0, 4, 4] },
    },
  ],
}))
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
  min-height: 0px;
  box-sizing: border-box;
}
.chart-wrap {
  position: relative;
  height: 100%;
  min-height: 0;
}
</style>