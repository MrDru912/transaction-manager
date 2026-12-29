<template>
     <section class="w-100 h-100">
     <header class="filter-section">
     <StatsNavBar />
     </header>
      <div class="stats-grid">
        <SectionHeader class="head-left" title="Financial summary" :options="summaryOptions" v-model="summaryView" />
        <SectionHeader class="head-right" title="Breakdown by category" :options="breakdownOptions" v-model="breakdownView" />
          <div class="stats-cell number-row area-numbers">
          <NumberCard title="Balance" :value="totalBalance" :currency="activeCurrency" color="var(--accent-color)"/>
          <NumberCard title="Expenses" sign="-" :value="totalExpenses" :currency="activeCurrency" color="var(--err-color)"/>
          <NumberCard title="Income" sign="+" :value="totalIncome" :currency="activeCurrency" color="var(--success-color)"/>
          
          
          </div>

          <div class="stats-cell chart-cell area-middle">
            <BalanceLineChart :transactions="tableTransactions" :currency="activeCurrency" :view="summaryView"/>
          </div>

          <div class="stats-cell chart-cell area-bottom">
          <!-- <CategoryBar :data="categoryData"/> -->
              <CashFlowBarChart :transactions="summaryTransactions" :currency="activeCurrency"/>
          </div>

            <div class="area-right">
              <div class="stats-cell chart-cell right-pie">
                <CategoryPie :data="categoryData"/>
              </div>
              <div class="stats-cell right-table">
                <CategoryTableChart :transactions="breakdownTransactions" :view="breakdownView"/>
              </div>
            </div>
          </div>
          <div class="d-flex d-md-none flex-column" style="width: 100%;">               
               <div style="flex: 1; overflow-y: auto; padding-top: calc(48px);">
               <v-tabs-window v-model="tab" style="width: 100%;">
               <v-tabs-window-item value="one">
               <v-card class="mx-auto" style="min-height: 100%;">
                    <v-card-text>
                    <PieChart :transactions="computedTransactions"/>
                    <CategoryTableChart :transactions="tableTransactions"/>
                    </v-card-text>
               </v-card>
               </v-tabs-window-item>

               <v-tabs-window-item value="two">
               <TransactionsByCategories :transactions="computedTransactions"/>
               </v-tabs-window-item>
               </v-tabs-window>
               </div>
          </div>
     </section>
</template>

<script setup lang="ts">
import { computed, Ref, ref, watch } from 'vue';
import PieChart from '../components/PieChart.vue'
import TransactionsByCategories from '../components/TransactionsByCategories.vue';
import BouncingButton from "../components/BouncingButton.vue";
import { useGlobalStore } from '../stores/globalStore';
import { useTransactionManager } from '../composables/useTransactions';
import { useCurrencies } from '../composables/useCurrencies';
import CategoryPie from '../components/CategoryPie.vue';
import CategoryBar from '../components/CategoryBar.vue';
import CashFlowChart from '../components/CashFlowBarChart.vue';
import CategoryTableChart from '../components/CategoryTableChart.vue'
import StatsNavBar from '../components/StatsNavBar.vue'
import { ALL_CURRENCIES_FILTER, DEFAULT_STATS_CURRENCY, filterTransactionsByDateInterval } from "../utils/filters";
import NumberCard from '../components/NumberCard.vue'
import BalanceLineChart from '../components/BalanceLineChart.vue'
import CashFlowBarChart from '../components/CashFlowBarChart.vue'
import SectionHeader from '../components/SectionHeader.vue'

const summaryView = ref('expense')
const breakdownView = ref('expense')

const summaryOptions = [
  { label: 'All', value: 'all' },
  { label: 'Expenses', value: 'expense' },
  { label: 'Income', value: 'income' },

]
const breakdownOptions = [
  { label: 'Expenses', value: 'expense' },
  { label: 'Income', value: 'income' },
]
const summaryTransactions = computed(() => {
  if (summaryView.value === 'all') return tableTransactions.value
  const type = summaryView.value === 'income' ? 'INCOMING' : 'OUTGOING'
  return tableTransactions.value.filter(t => String(t.type) === type)
})

// Date and currency filters (used by the table)
const tableTransactions = computed(() =>
  (transactions.value ?? [])
    .filter(t => filterTransactionsByDateInterval(t, store.filterFrom || undefined, store.filterTo || undefined))
    .filter(t => t.currency === activeCurrency.value)
)

const sumByType = (type: string) =>
  tableTransactions.value
    .filter(t => String(t.type) === type)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0)

const totalIncome = computed(() => sumByType('INCOMING'))
const totalExpenses = computed(() => sumByType('OUTGOING'))
const totalBalance = computed(() => totalIncome.value - totalExpenses.value)

const store = useGlobalStore();
const  { data: currencies } = useCurrencies();
const { transactions } = useTransactionManager();



const activeCurrency = computed(() =>
  store.statsCurrencyFilter === ALL_CURRENCIES_FILTER
    ? DEFAULT_STATS_CURRENCY
    : store.statsCurrencyFilter
)

const currencyOptions = computed(() => [ALL_CURRENCIES_FILTER, ...(currencies.value ?? [])]);

const tab = ref(null);

// const transactionCurrency: Ref<undefined | string> = ref(store.statsCurrencyFilter);

// const transactionTypes = ['All', 'Outgoing', 'Incoming']
// const transactionType = ref(transactionTypes[0])
function transactionTypeUpdated (newValue: string) {
    store.setTransactionType(newValue);
}

function transactionCurrencyUpdated (newValue: string) {
    store.setCurrencyFilter(newValue);
}

// The same, plus the income/expense filter (used by the other charts)
const computedTransactions = computed(() =>
  tableTransactions.value
    .filter(t => store.transactionType === 'All' || store.transactionType === t.type)
)

const breakdownTransactions = computed(() => {
  const type = breakdownView.value === 'income' ? 'INCOMING' : 'OUTGOING'
  return tableTransactions.value.filter(t => String(t.type) === type)
})

const categoryData = computed(() => {
  const sums: Record<string, number> = {}
  for (const t of breakdownTransactions.value) {
    sums[t.category.name] = (sums[t.category.name] || 0) + Math.abs(t.amount)
  }
  return Object.entries(sums).map(([name, value]) => ({ name, value }))
})
</script>

<style scoped>

/* .tool-bar{
     background-color: blue;
     position: fixed;
     z-index: 10;
     width: 100%;
     background-color: whitesmoke;
     max-height: 110px;
}


.navigation-part {
  display: flex;
  flex-direction: row;
  flex-wrap: nowrap;
  justify-content: center;
  gap: 10px;
} */


/* @media (max-width: 1023px) {
     .tool-bar{
          height: calc(60px + 48px);
          background-color: pink;
     }
} */

@media (max-width: 1023px) {
     .tool-bar{
          height: calc(60px + 48px);
          background-color: pink;
     }
}


:deep(.v-tab) {
  color: rgba(255, 255, 255, 0.7) !important;
}

:deep(.v-tab--selected) {
  color: white !important;
}

.stats-grid {
  display: none; /* mobile uses the tabs */
}

@media (min-width: 960px) {
  .stats-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    /* inside .stats-grid in the media query */
    grid-template-rows: auto 80px repeat(10, minmax(34px, 1fr));
    gap: 16px;
    padding: 0 16px 0 16px;
    height: calc(100% - 65px);
    overflow: auto;
  }
}

.head-left    { grid-column: 1; grid-row: 1; }
.head-right   { grid-column: 2; grid-row: 1; }

.area-numbers { grid-column: 1; grid-row: 2 / 3; gap: 16px; }
.area-middle  { grid-column: 1; grid-row: 3 / 8; }
.area-bottom  { grid-column: 1; grid-row: 8 / 13; }

.stats-cell {
  min-width: 0;
  min-height: 0;
  background: #fff;
}

.chart-cell > * {
  width: 100%;
  height: 100%;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
}

.stats-cell.number-row {
  display: flex;
}

.number-row > .number-card {
  flex: 1;
  min-width: 0;
  gap: 2px;
  padding: 4px 16px;
  padding: 4px 12px;          /* first value = top/bottom, second = sides */
  justify-content: center;
}

/* thin dividers between the three numbers */
.number-row > .number-card + .number-card {
  border-left: 1px solid #eee;
}

/* right column: one card holding pie + table */
.area-right {
  grid-column: 2;
  grid-row: 2 / 13;
  display: flex;
  flex-direction: column;
  min-height: 0;
  overflow-y: auto;
  scrollbar-width: thin;
  background: #fff;
  border: 1px solid #e5e5e5;
  border-radius: 4px;
}

.right-pie { flex: 0 0 calc(50% + 40px); }

.right-table {
  flex: 1 0 auto;
  display: flex;
  flex-direction: column;
}

.right-pie > * { border: 0; }

.right-table > * {
  flex: 1;
  border: 0;
}
</style>