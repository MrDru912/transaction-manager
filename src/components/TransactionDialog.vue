<script setup lang="ts">
import { computed, ref } from "vue";
import { dateToString } from "../utils/dateUtils"
import { Category, Transaction } from "../types";
import { useTransactionMutations } from "../composables/useTransactions";
import { OperationType } from "./OperationType";
import { TransactionType } from "../types/TransactionType";
import MyBtn from "./MyBtn.vue";
import MyInput from "./MyInput.vue";
import MyTextarea from "./MyTextarea.vue";
import MySelect from "./MySelect.vue";
import MySearchSelect from "./MySearchSelect.vue";
import BaseFormCard from "./BaseFormCard.vue";

const props = withDefaults(
  defineProps<{
    mode: OperationType;
    currencies?: string[];
    categories?: Category[];
    transaction: Transaction;
    transactionIndex?: number;
  }>(),
  {
    currencies: () => [],
    categories: () => [],
    transactionIndex: undefined,
  },
);

const emits = defineEmits<{
  (event: "close-form"): void;
}>();

const { addTransaction: useAddTransaction, updateTransaction: useUpdateTransaction } = useTransactionMutations()

const modeHeader = computed(() => {
  return props.mode === OperationType.ADD ? "Add transaction" : "Update transaction";
});

const transactionDate = ref(props.transaction.createdAt === undefined ? new Date().toISOString().split('T')[0] : dateToString(props.transaction.createdAt));
const transactionAmount = ref(props.transaction.amount == undefined ? 0 : props.transaction.amount);
const transactionCategory = ref(props.transaction.category == undefined ? props.categories[0] : props.transaction.category);
const transactionCurrency = ref(props.transaction.currency == undefined ? props.currencies[0] : props.transaction.currency);
const transactionLocation = ref(props.transaction.counterparty == undefined ? "" : props.transaction.counterparty);
const transactionOrganisation = ref(props.transaction.counterparty == undefined ? "" : props.transaction.counterparty);
const transactionDescription = ref(props.transaction.description == undefined ? "" : props.transaction.description);
const transactionType = ref(props.transaction.type ?? TransactionType.OUTGOING);

async function sumbitTransactionForm(event) {
  console.log('sumbitTransactionForm');

    event.preventDefault();
    const today = new Date().toISOString().split('T')[0];
    
    if (transactionDate.value > today) {
      alert('Date cannot be in the future.');
      return;
    }
    console.log("Transaction location: " + transactionLocation.value);
    const transaction: Transaction = {
      id: props.mode === OperationType.ADD ? undefined : props.transaction.id,
      createdAt: new Date(Date.parse(transactionDate.value)),
      amount: Number(transactionAmount.value),
      currency: transactionCurrency.value,
      counterparty: transactionOrganisation.value,
      location: transactionLocation.value,
      category: transactionCategory.value,
      description: transactionDescription.value,
      type: transactionType.value
    }
    transaction.createdAt.setHours(0, 0, 0, 0);
  
    console.log("Submitiing transaction in the form: " + JSON.stringify(transaction));
    
    if (props.mode === OperationType.ADD) {
      console.log("Adding new transaction: " + JSON.stringify(transaction));
      const transactionPayload = {
        ...transaction,
        categoryId: transaction.category.id,
      };
      await useAddTransaction(transactionPayload);
    } else {
      console.log("Editing transaction");
      await useUpdateTransaction(transaction);
    }
  emits('close-form');
}

</script>

<template>
    <form @submit="sumbitTransactionForm">
  <BaseFormCard :width="350" :height="530">
    <template #header >
      <slot name="header" />
      <span style="background-color: var(--accent-bg-color) !important; padding: 8px 12px;">
        {{ modeHeader }}
      </span>
    </template>
    <template #body>
        <div class="form-grid">
          <div class="form-row-2">
            <MyInput 
              type="date" 
              label="Date" 
              v-model="transactionDate" 
              required
            />  
            <MyInput 
              type="number" 
              label="Amount" 
              v-model="transactionAmount" 
              required 
              min="0.01" 
              step="0.01"
            />
          </div>
          <div class="form-row-2">
            <MySearchSelect 
              v-model="transactionCurrency" 
              label="Currency" 
              :items="currencies"
            />
            <MySelect 
              v-model="transactionType" 
              label="+/-" 
              :items="['INCOMING', 'OUTGOING']"
            />
            </div>
          
          <MySelect 
            v-model="transactionCategory" 
            label="Category"
            :max-height="150"
            :items="categories" 
            item-title="name" 
            item-value="id" 
            return-object
          />
          
          <div class="form-row-2">
            <MyInput 
              label="Organisation" 
              v-model="transactionOrganisation" 
              placeholder="Tesco"
            />
            <MyInput 
              label="Location" 
              v-model="transactionLocation" 
              placeholder="Prague"
            />
          </div>
          
          <MyTextarea 
            label="Description" 
            v-model="transactionDescription" 
            placeholder="Bought meat, eggs and milk"
            :rows="3"
          />
        </div>
    </template>
    <template #actions>
        <MyBtn type="button" variant="outlined" color="#e57373" :width="60" @click="$emit('close-form')">Cancel</MyBtn>
        <MyBtn type="submit" variant="filled" color="var(--grey)" hover-color="var(--accent-color)" :width="60">Save</MyBtn>
    </template>
  </BaseFormCard>
  </form>
</template>

<style scoped>

.form-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-row-2 {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

</style>