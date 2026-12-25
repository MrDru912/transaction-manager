<template>
  <BaseFormCard :width="300" :height="360">
    <template #header>
        <span style="background-color: var(--accent-bg-color) !important; padding: 8px 12px;">
            Transaction list filters
        </span>
    </template>
    <template #body>
        <MyInput 
          v-model="filterFrom"
          label="From" 
          type="date"
        />
        <MyInput 
          v-model="filterTo"
          variant="underlined"
          label="To" 
          type="date"
        />

        <!-- <v-select
          v-model="store.statsCurrencyFilter"
          variant="underlined"
          style="height: 50px;"
          class="mx-1 filter-text-field"
          label="Filter by currency"
          color="primary"
          :items="currencies"
          :hide-details="true"
          @update:modelValue="transactionCurrencyUpdated"
        />
        <v-select
          v-model="store.transactionType"
          variant="underlined"
          style="height: 50px;"
          class="mx-1 filter-text-field"
          label="Filter by type"
          color="primary"
          :items="store.transactionTypes"
          :hide-details="true"
          @update:modelValue="transactionTypeUpdated"
        /> -->
          <div class="form-row-2">
            <!-- <MySelect 
              v-model="currencyFilter" 
              label="Currency" 
              :items="currencyOptions"
            /> -->
            <MySearchSelect 
              v-model="currencyFilter" 
              label="Currency" 
              :items="currencyOptions"
              item-title="title"
              item-value="value"
            />
            <MySelect 
              v-model="typeFilter" 
              label="+/-" 
              :items="['All', 'INCOMING', 'OUTGOING']"
            />
            </div>          
          <!-- <MySelect 
            v-model="transactionCategory" 
            label="Category"
            :max-height="150"
            :items="categories" 
            item-title="name" 
            item-value="id" 
            return-object
          /> -->
    </template>
    <template #actions>
        <MyBtn type="button" variant="outlined" color="#e57373" :width="60" @click="$emit('close-form')">Close</MyBtn>
        <MyBtn type="submit" variant="filled" color="var(--grey)" hover-color="var(--accent-color)" :width="60" @click="applyFilters">Apply</MyBtn>
    </template>
  </BaseFormCard>
</template>

<script setup lang="ts">
import { computed, ref } from "vue";
import BouncingButton from "./BouncingButton.vue";
import { Category } from "../types";
import { OperationType } from "./OperationType";
import { useCategoryMutations } from "../composables/useCategories";
import MyBtn from "./MyBtn.vue";
import MyInput from "./MyInput.vue";
import BaseFormCard from "./BaseFormCard.vue";
import { useGlobalStore } from "../stores/globalStore";
import { useCurrencies } from "../composables/useCurrencies";
import { ALL_CURRENCIES_FILTER } from "../utils/filters";
import MySelect from "./MySelect.vue";
import MySearchSelect from "./MySearchSelect.vue";

const { addCategory: useAddcategory, updateCategory: useUpdateCategory } = useCategoryMutations();

const store = useGlobalStore();
const  { data: currencies } = useCurrencies();

const currencyOptions = computed(() => {
  return [
    { title: 'All', value: ALL_CURRENCIES_FILTER },
    ...(currencies.value ?? []).map(currency => ({ title: currency, value: currency }))
  ];
})

const emits = defineEmits<{
(event: "close-form"): void;
}>();

const currencyFilter = ref(store.statsCurrencyFilter);
const typeFilter = ref(store.transactionType);
const filterFrom = ref(store.filterFrom || undefined);
const filterTo = ref(store.filterTo || undefined);

const closeForm = () => {
  emits('close-form');
}

const applyFilters = () => {
  store.setDateFromFilter(filterFrom.value);
  store.setDateToFilter(filterTo.value);
  store.setCurrencyFilter(currencyFilter.value);
  store.setTransactionType(typeFilter.value);
  closeForm();
}
</script>


<style scoped>


.form-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

</style>