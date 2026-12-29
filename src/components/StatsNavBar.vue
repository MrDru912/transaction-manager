<!-- StatsNavBar.vue -->
<template>
  <div class="controls-container d-flex">
    <MyBtn
      variant="text"
      color="var(--grey)"
      hover-color="var(--accent-color)"
      @click="filtersDialog = true"
    >
      <v-icon size="small">mdi-filter</v-icon>
      Filters
    </MyBtn>
    <span class="separator">|</span>
    <div class="months">
      <MyBtn
        v-for="(name, i) in months"
        :key="name"
        variant="text"
        :color="month === i ? 'var(--accent-color)' : 'var(--grey)'"
        hover-color="var(--accent-color)"
        @click="month = month === i ? undefined : i"
      >
        {{ name }}
      </MyBtn>
    </div>
  </div>

  <MyDialog v-model="filtersDialog">
    <FiltersDialog :allow-all-currencies="false" @close-form="filtersDialog = false" />
  </MyDialog>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import MyBtn from './MyBtn.vue'
import MyDialog from './MyDialog.vue'
import FiltersDialog from './FiltersDialog.vue'
import { useGlobalStore } from '../stores/globalStore'

const filtersDialog = ref(false)


const store = useGlobalStore()

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const year = new Date().getFullYear()              // add
const pad = (n: number) => String(n).padStart(2, '0')   // add

const rangeOf = (m: number) => {
  const lastDay = new Date(year, m + 1, 0).getDate()
  return {
    from: `${year}-${pad(m + 1)}-01`,
    to: `${year}-${pad(m + 1)}-${lastDay}`,
  }
}

const month = computed({
  // which month button matches the current dates, if any
  get: () => {
    const i = months.findIndex((_, m) => {
      const r = rangeOf(m)
      return store.filterFrom === r.from && store.filterTo === r.to
    })
    return i === -1 ? undefined : i
  },
  // a click on a month button
  set: (m: number | undefined) => {
    const r = m === undefined ? { from: '', to: '' } : rangeOf(m)
    store.filterFrom = r.from
    store.filterTo = r.to
  },
})
</script>

<style scoped>
.controls-container {
  align-items: center;
  gap: 8px;
  padding: 8px;
  background-color: #fff;
}

.separator {
  color: #ccc;
  font-size: 24px;
  padding: 0 12px 0 4px;
  user-select: none;
}

.months {
  display: flex;
  gap: 4px;
  min-width: 0;
}
</style>