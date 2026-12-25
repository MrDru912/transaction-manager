<template>
     <section class="w-100 h-100">
        <header class="filter-section">
             <v-row no-gutters>
                </v-row>
          </header>
          <div class="d-none d-md-flex" style="display: flex; flex-direction: row; width: 100%; align-items: stretch;  height: calc(100% - 65px);">
               <CategoryPie :data="categoryData"/>
               <CategoryBar :data="categoryData" />
               <!-- <CashFlowChart :data="categoryData" /> -->
          </div>
          <div class="d-flex d-md-none flex-column" style="width: 100%;">               
               <div style="flex: 1; overflow-y: auto; padding-top: calc(48px);">
               <v-tabs-window v-model="tab" style="width: 100%;">
                    <v-tabs-window-item value="one">
                    <v-card class="mx-auto" style="min-height: 100%;">
                         <v-card-text>
                         <PieChart :transactions="computedTransactions"/>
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
import { computed, Ref, ref } from 'vue';
import PieChart from '../components/PieChart.vue'
import TransactionsByCategories from '../components/TransactionsByCategories.vue';
import BouncingButton from "../components/BouncingButton.vue";
import { useGlobalStore } from '../stores/globalStore';
import { ALL_CURRENCIES_FILTER, filterTransactionByCurrency, filterTransactionsByDateInterval } from "../utils/filters";
import { useTransactionManager } from '../composables/useTransactions';
import { useCurrencies } from '../composables/useCurrencies';
import CategoryPie from '../components/CategoryPie.vue';
import CategoryBar from '../components/CategoryBar.vue';
import CashFlowChart from '../components/CashFlowChart.vue';

const store = useGlobalStore();
const  { data: currencies } = useCurrencies();
const { transactions } = useTransactionManager()
const currencyOptions = computed(() => [ALL_CURRENCIES_FILTER, ...(currencies.value ?? [])]);

const tab = ref(null);

const filterFrom: Ref<undefined | string> = ref(undefined)
const filterTo: Ref<undefined | string> = ref(undefined)

// const transactionCurrency: Ref<undefined | string> = ref(store.statsCurrencyFilter);

// const transactionTypes = ['All', 'Outgoing', 'Incoming']
// const transactionType = ref(transactionTypes[0])
function transactionTypeUpdated (newValue: string) {
    store.setTransactionType(newValue);
}

function transactionCurrencyUpdated (newValue: string) {
    store.setCurrencyFilter(newValue);
}

const computedTransactions = computed(() => transactions.value
    ? transactions.value
        .filter(t => filterTransactionsByDateInterval(t, filterFrom.value, filterTo.value))
        .filter(t => store.transactionType === 'All' || store.transactionType === t.type)
        .filter(t => filterTransactionByCurrency(t, store.statsCurrencyFilter))
    : []
);

// Compute category totals
const categorySums = computed(() => {
  const sums: Record<string, number> = {}
  for (const t of computedTransactions.value) {
    sums[t.category.name] = (sums[t.category.name] || 0) + t.amount
  }
  return sums
})

const total = computed(() =>
  Object.values(categorySums.value).reduce((a, b) => a + b, 0)
)

const categories = computed(() => Object.keys(categorySums.value))

const percentages = computed(() =>
  categories.value.map(cat =>
    (categorySums.value[cat] / total.value) * 100
  )
)

const categoryData = computed(() => {
    return Object.entries(categorySums.value).map(([name, value]) => ({ name, value }));
});


// function transactionCurrencyUpdated (newValue: string) {
//      store.setCurrencyFilter(newValue);
// }

// watch(() => store.statsCurrencyFilter, (newValue) => {
//      transactionCurrency.value = newValue;
// })

const option = computed(() => ({
  tooltip: { trigger: 'item', formatter: '{b}: {c} ({d}%)' },
  legend: { bottom: 0 },
  series: [{ type: 'pie', radius: '65%', center: ['50%', '45%'], data: computedTransactions }],
}))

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

</style>