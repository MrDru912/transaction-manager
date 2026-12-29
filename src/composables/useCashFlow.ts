import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import * as echarts from 'echarts'
import type { Transaction } from '../types'

export interface Period {
  label: string
  income: number
  expense: number
}

const pad = (n: number) => String(n).padStart(2, '0')

// Groups by day for ranges up to about two months, otherwise by month.
// Empty days or months are kept, so the time axis has no jumps.
export function groupByPeriod(transactions: Transaction[]): Period[] {
  if (!transactions.length) return []

  const items = transactions
    .map(t => ({ t, date: new Date(t.createdAt) }))
    .sort((a, b) => a.date.getTime() - b.date.getTime())

  const first = items[0].date
  const last = items[items.length - 1].date
  const daily = last.getTime() - first.getTime() <= 62 * 24 * 60 * 60 * 1000

  const label = (d: Date) =>
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}` + (daily ? `-${pad(d.getDate())}` : '')

  const periods = new Map<string, Period>()
  const cursor = new Date(first.getFullYear(), first.getMonth(), daily ? first.getDate() : 1)
  while (cursor <= last) {
    periods.set(label(cursor), { label: label(cursor), income: 0, expense: 0 })
    if (daily) cursor.setDate(cursor.getDate() + 1)
    else cursor.setMonth(cursor.getMonth() + 1)
  }

  for (const { t, date } of items) {
    const period = periods.get(label(date))!
    if (String(t.type) === 'INCOMING') period.income += Math.abs(t.amount)
    else period.expense += Math.abs(t.amount)
  }

  return [...periods.values()]
}

// ECharts draws on a canvas, so CSS variables have to be read as real values
export const cssColor = (name: string, fallback: string) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback

export const moneyFormatter = (currency: string) => (value: unknown) => {
  const n = Number(value)
  try {
    return new Intl.NumberFormat('en-GB', { style: 'currency', currency }).format(n)
  } catch {
    return `${n.toFixed(2)} ${currency}`
  }
}

// Creates the chart, redraws it on data changes and resizes it with its box
export function useEChart(getOption: () => echarts.EChartsOption) {
  const el = ref<HTMLDivElement>()
  const option = computed(getOption)
  let chart: echarts.ECharts | undefined
  let observer: ResizeObserver | undefined

  const draw = () => chart?.setOption(option.value, true)

  onMounted(() => {
    observer = new ResizeObserver(() => {
      // A hidden box has no size, so wait until it is visible
      if (!el.value?.clientWidth || !el.value.clientHeight) return
      if (chart) return chart.resize()
      chart = echarts.init(el.value)
      draw()
    })
    observer.observe(el.value!)
  })

  watch(option, draw)

  onBeforeUnmount(() => {
    observer?.disconnect()
    chart?.dispose()
  })

  return el
}