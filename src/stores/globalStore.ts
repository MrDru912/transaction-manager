import { defineStore } from 'pinia'
// import { Transaction } from '../interfaces/Transaction';
import { Ref, ref } from 'vue';
import { TransactionType } from '../types/TransactionType';
import { ALL_CURRENCIES_FILTER, TransactionTypeItem } from '../utils/filters';

const CURRENCY_FILTER_STORAGE_KEY = 'currency-filter-v2'

export const useGlobalStore = defineStore('global', () => {
  // const transactionTypes = ['All', 'Outgoing', 'Incoming']

  const transactionTypes: TransactionTypeItem[] = [
    { title: 'All', value: 'ALL' },
    { title: 'Incoming', value: TransactionType.INCOMING },
    { title: 'Outgoing', value: TransactionType.OUTGOING },
  ]

  const savedCurrencyFilter = localStorage.getItem(CURRENCY_FILTER_STORAGE_KEY)
  const legacyCurrencyFilter = localStorage.getItem('currency-filter')
  const initialCurrencyFilter = savedCurrencyFilter ?? (
    !legacyCurrencyFilter || legacyCurrencyFilter === 'ALL'
      ? ALL_CURRENCIES_FILTER
      : legacyCurrencyFilter
  )

  if (savedCurrencyFilter === null) {
    localStorage.setItem(CURRENCY_FILTER_STORAGE_KEY, initialCurrencyFilter)
  }

  const statsCurrencyFilter = ref(initialCurrencyFilter)
  const transactionType: Ref<TransactionType | 'ALL'> = ref(localStorage.getItem('transaction-type') as TransactionType | 'ALL' || TransactionType.OUTGOING)

  function setCurrencyFilter(value: string) {
    statsCurrencyFilter.value = value
    localStorage.setItem(CURRENCY_FILTER_STORAGE_KEY, value)
  }

  function setTransactionType(value: string) {
    transactionType.value = value as TransactionType | 'ALL'
    localStorage.setItem('transaction-type', value)
  }

  const filterFrom: Ref<undefined | string> = ref(undefined)
  const filterTo: Ref<undefined | string> = ref(undefined)

  function setDateFromFilter(value: string | undefined) {
    filterFrom.value = value;
    localStorage.setItem('date-from', value || '')
  }

  function setDateToFilter(value: string | undefined) {
    filterTo.value = value;
    localStorage.setItem('date-to', value || '')
  }

  // const statsCurrencyFilter = ref("USD")
  // const transactionType: Ref<TransactionType | null> = ref(TransactionType.OUTGOING)
    return { filterFrom, filterTo, setDateFromFilter, setDateToFilter, statsCurrencyFilter, transactionType, setTransactionType, setCurrencyFilter, transactionTypes }
})
