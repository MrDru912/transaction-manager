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
  </div>

  <MyDialog v-model="filtersDialog">
    <FiltersDialog :allow-all-currencies="false" @close-form="filtersDialog = false" />
  </MyDialog>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import MyBtn from './MyBtn.vue'
import MyDialog from './MyDialog.vue'
import FiltersDialog from './FiltersDialog.vue'

const filtersDialog = ref(false)
</script>

<style scoped>
.controls-container {
  gap: 8px;
  padding: 8px;
  background-color: #ffffff;
}
</style>