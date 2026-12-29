<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Transaction } from '../types'
import { useGlobalStore } from '../stores/globalStore'

type Direction = 'income' | 'expense'

// Works for 'Incoming' or 'INCOMING'; every other value counts as an expense
const directionOf = (type: unknown): Direction =>
  String(type).toLowerCase() === 'incoming' ? 'income' : 'expense'

const store = useGlobalStore()

const props = withDefaults(
  defineProps<{
    transactions?: Transaction[]
    /** Subcategory names the user created in advance */
    incomeCategories?: string[]
    expenseCategories?: string[]
    /** Currency shown first, if there are transactions in it */
    currency?: string
    locale?: string
    view?: string
  }>(),
  {
    transactions: () => [],
    incomeCategories: () => [],
    expenseCategories: () => [],
    currency: 'CZK',
    locale: 'en-GB',
  },
)

const colors = ['#7C3AED', '#C9B6E4', '#D8B4D8', '#E9C9E9', '#F5B8C8'];

const percentOf = (value: number, whole: number) =>
  whole === 0 ? 0 : (value / whole) * 100

// Amounts in different currencies can't be added up, so show one at a time
const currencies = computed(() => [
  ...new Set(props.transactions.map(t => t.currency).filter(Boolean)),
])

const selected = ref(props.currency)

const activeCurrency = computed(() =>
  currencies.value.includes(selected.value)
    ? selected.value
    : (currencies.value[0] ?? props.currency),
)

function buildGroup(type: Direction, title: string, predefined: string[]) {
  const sums = new Map<string, number>()

  // Start with every predefined subcategory, so unused ones show as 0
  for (const name of predefined) sums.set(name, 0)

  // A category missing from the list is still added, so no money is lost
  for (const t of props.transactions) {
    if (directionOf(t.type) !== type || t.currency !== activeCurrency.value) continue
    const name = t.category?.name ?? 'Uncategorized'
    sums.set(name, (sums.get(name) ?? 0) + Math.abs(t.amount))
  }

  const total = [...sums.values()].reduce((a, b) => a + b, 0)

  const rows = [...sums].map(([name, amount], i) => ({
    name,
    amount,
    percent: percentOf(amount, total),
    color: colors[i % colors.length],
  }))

  return { type, title, total, rows }
}

const groups = computed(() => [
  buildGroup('income', 'Income', props.incomeCategories),
  buildGroup('expense', 'Expenses', props.expenseCategories),
])

const balance = computed(() => groups.value[0].total - groups.value[1].total)

const balancePercent = computed(() =>
  percentOf(balance.value, groups.value[0].total),
)

// Follow the page's income/expense filter
const showAll = computed(() => !props.view)

const visibleGroups = computed(() =>
  groups.value.filter(g => !props.view || g.type === props.view),
)

const formatter = computed(
  () => new Intl.NumberFormat(props.locale, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }),
)

const formatMoney = (value: number, type?: 'income' | 'expense') => {
  const sign =
    value === 0 ? '' : value < 0 ? '-' : type === 'income' ? '+' : type === 'expense' ? '-' : ''

  return `${sign}${formatter.value.format(Math.abs(value))} ${activeCurrency.value}`
}
</script>

<template>
  <div class="table-container">
    <div class="header">
      <h3 class="title">Details</h3>
      <label v-if="currencies.length > 1">
        Currency
        <select :value="activeCurrency" @change="selected = ($event.target as HTMLSelectElement).value">
          <option v-for="c in currencies" :key="c" :value="c">{{ c }}</option>
        </select>
      </label>
    </div>

    <div class="table-scroll">
      <table class="category-table">
        <thead>
          <tr>
            <th scope="col">Category</th>
            <th scope="col" class="number">Amount</th>
            <th scope="col" class="number">%</th>
          </tr>
        </thead>

        <tbody v-for="group in visibleGroups" :key="group.type">
          <tr class="group-row">
            <th scope="rowgroup">{{ group.title }}</th>
            <td class="number">{{ formatMoney(group.total, group.type) }}</td>
            <td class="number">{{ group.total ? '100.0' : '0.0' }}%</td>
          </tr>

          <tr v-for="row in group.rows" :key="row.name">
            <th scope="row" class="subcategory">
              <span class="dot" :style="{ backgroundColor: row.color }"></span>
              {{ row.name }}
              <span class="bar">
                <span class="bar-fill" :style="{ width: `${row.percent}%`, backgroundColor: row.color }"></span>
              </span>
            </th>
            <td class="number">{{ formatMoney(row.amount, group.type) }}</td>
            <td class="number percent">{{ row.percent.toFixed(1) }}%</td>
          </tr>

          <tr v-if="group.rows.length === 0">
            <td colspan="3" class="empty">No categories yet</td>
          </tr>
        </tbody>

        <tfoot v-if="showAll">
          <tr :class="{ negative: balance < 0 }">
            <th scope="row">Balance</th>
            <td class="number">{{ formatMoney(balance) }}</td>
            <td class="number" title="Share of income">
              {{ groups[0].total ? `${balancePercent.toFixed(1)}%` : '–' }}
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
</template>

<style scoped>
.table-container {
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 0;
  box-sizing: border-box;
  padding: 16px 8px 8px;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
  color: #464646;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 8px 8px;
}

.title { margin: 0; font-size: 14px; font-weight: 750; }

.table-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;        /* only the table rows scroll */
  scrollbar-width: none;   /* no visible scrollbar */
}

.category-table { width: 100%; border-collapse: collapse; font-size: 13px; }

th, td {
  padding: 6px 8px;
  text-align: left;
  font-weight: normal;
  border-bottom: 1px solid #eee;
}

thead th {
  position: sticky;
  top: 0;
  background: #fff;
  color: #888;
  font-size: 12px;
}

.number { text-align: right; white-space: nowrap; font-variant-numeric: tabular-nums; }

.group-row { background: #f4eefd; }
.group-row > *, tfoot tr > * { font-weight: 700; }

.subcategory { text-transform: capitalize; }

.dot {
  display: inline-block;
  width: 16px;
  height: 10px;
  margin-right: 8px;
  border-radius: 3px;
}

.percent, .empty { color: #888; }
.negative { color: var(--err-color); }
.bar {
  display: block;
  height: 3px;
  margin-top: 4px;
  background: #eee;
  border-radius: 2px;
}

.bar-fill {
  display: block;
  height: 100%;
  border-radius: 2px;
  transition: width 0.6s ease-out;
}
</style>