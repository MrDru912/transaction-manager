<template>
    <section class="table-section">
        <header>
            <FiltersAndFunctionsBar
                @add-item="setTransactionForAdd"
                @manage-categories="manageCategories"
                @download="downloadTransactionsList">
                <!-- Desktop buttons -->
                <template #actions-desktop>
                  <BouncingButton @click="setTransactionForAdd">ADD TRANSACTION</BouncingButton>
                  <BouncingButton @click="manageCategories">CATEGORIES</BouncingButton>
                  <BouncingButton @click="downloadTransactionsList">EXPORT IN .CSV</BouncingButton>
                </template>

                <!-- Mobile menu items -->
                <template #actions-mobile>
                  <v-list-item @click="setTransactionForAdd" title="Add transaction" />
                  <v-list-item @click="manageCategories" title="Manage categories" />
                  <v-list-item @click="downloadTransactionsList" title="Export in .csv" />
                </template>

                <!-- Dialogs -->
                <template #dialogs>
                  <MyDialog v-model="categoriesDialog">
                    <CategoriesDialogList
                      :transactions="transactions"
                      :categories="categories"
                      @close-form="categoriesDialog = false"
                    />
                  </MyDialog> 
                  <MyDialog v-model="transactionDialog">
                      <TransactionDialog
                        :mode="transactionMode"
                        :transaction="selectedTransaction"
                        :categories="categories"
                        :currencies="currencies"
                        @close-form="transactionDialog = false"
                      />
                  </MyDialog> 
                </template>

          </FiltersAndFunctionsBar>
        </header>
          <v-divider></v-divider>

        <!-- Table -->
        <div class="table-wrapper d-none d-sm-flex flex-column">
            <v-data-table-virtual
            fixed-header
            :headers="headers"
            :items="computedTransactions"
            height="auto"
            width="100%"
            >
            <template #item.actions="{ item, index }">
                <div class="d-flex justify-center align-center">
                  <!-- <v-btn color="primary" variant="tonal" height="40px" width="70px" class="ma-0 mr-1" @click="updateTransaction(item)">
                      <v-icon icon="mdi-pencil" size="large" />
                  </v-btn> -->
                  <!-- <MyBtn color="#555555" hover-color="#7C3AED" variant="filled" height="40px" width="70px" class="ma-0 mr-1" @click="updateTransaction(item)">
                    <v-icon icon="mdi-pencil" size="large" />
                  </MyBtn> -->
                  <MyBtn 
  color="var(--accent-color)" 
  variant="text" 
  height="34px" 
  width="68px"
  class="ma-0 mr-1"
  @click="updateTransaction(item)"
>
                    <v-icon icon="mdi-pencil" size="large" />
</MyBtn>


                  <ConfirmationBtn
                    variant="delete"
                    tooltip="Permanently delete this item"
                    text="Confirm?"
                    height="34px"
                    width="68px"
                    @delete="deleteItem(index)"
                    :delete-duration="800">
                    <v-icon size="large">mdi-delete</v-icon>
                  </ConfirmationBtn>


                </div>
            </template>
            <template #item.category="{ item }">
                {{ item.category.name }}
            </template>

            <template #item.date="{ item }">
                {{ new Date(item.createdAt).toLocaleDateString('cs-CZ', { year:"numeric", month:"short", day:"numeric"}) }}
            </template>
            <template #item.amount="{ item }">
                <MyChip
                    :label="getFormattedAmount(item)"
                    :color="item.type === TransactionType.OUTGOING ? 'var(--err-color)' : 'var(--success-color)'"
                />
            </template>

            </v-data-table-virtual>
        </div>

        <!-- Mobile list view (visible on small screens) -->
<div class="mobile-list d-flex d-sm-none flex-column">
  <v-list class="pa-0">
    <template v-for="(item, index) in computedTransactions" :key="index">
      <v-list-item
        class="transaction-item px-3 py-2"
        lines="two"
        @click="updateTransaction(item, index)"
      >
        <div class="mobile-item-grid text-body-2">
          <div class="mobile-contact-date">
            <span class="text-truncate">{{ item.counterparty || 'N/A' }}</span>
            <span>
              {{ new Date(item.createdAt).toLocaleDateString('cs-CZ', {
                year: 'numeric',
                month: 'short',
                day: 'numeric'
              }) }}
            </span>
          </div>
          <div class="mobile-category text-truncate">
            {{ item.category.name }}
          </div>
            <MyChip
              :label="getFormattedAmount(item)"
              :color="item.type === TransactionType.OUTGOING ? 'var(--err-color)' : 'var(--success-color)'"
            />
            <ConfirmationBtn
              tooltip="Permanently delete this item"
              height="34px"
              width="68px"
              text="Confirm?"
              @click.stop
              @delete="deleteItem(index)"
            >
              <v-icon size="large">mdi-delete</v-icon>
            </ConfirmationBtn>

        </div>

        <!-- <template #append>
          <div class="d-flex align-center ga-2">
            <MyChip
              :label="getFormattedAmount(item)"
              :color="item.type === TransactionType.OUTGOING ? 'var(--err-color)' : 'var(--success-color)'"
            />
            <ConfirmationBtn
              tooltip="Permanently delete this item"
              height="34px"
              width="64px"
              text="Delete?"
              @click.stop
              @delete="deleteItem(index)"
            >
              <v-icon size="large">mdi-delete</v-icon>
            </ConfirmationBtn>
          </div>
        </template> -->
      </v-list-item>
      
      <v-divider v-if="index < computedTransactions.length - 1" />
    </template>
  </v-list>
</div>

<!-- Your existing desktop table -->
<!-- <div class="table-wrapper d-none d-sm-flex flex-column">
</div> -->

  <!-- <MyDialog v-model="transactionDialog">
    <TransactionDialog
      :mode="transactionMode"
      :transaction="selectedTransaction"
      :categories="categories"
      :currencies="currencies"
      @close-form="transactionDialog = false"
    />
  </MyDialog>  -->

  <!-- <Transition name="dialog">
      <div v-if="transactionDialog" class="dialog-backdrop" @click="transactionDialog = false">
        <div class="dialog-content" @click.stop>
          <TransactionDialog
            :mode="OperationType.UPDATE"
            :transaction="selectedTransaction"
            :categories="categories"
            :currencies="currencies"
            @close-form="transactionDialog = false"
          />
        </div>
      </div>
      </Transition> -->

      <!-- <MyDialog v-model="transactionDialog">
          <TransactionDialog
            :mode="OperationType.ADD"
            :transaction="selectedTransaction"
            :categories="categories"
            :currencies="currencies"
            @close-form="transactionDialog = false"
          />
      </MyDialog>  -->

      
    </section>
</template>

<script setup lang="ts">
import { computed, Ref, ref } from "vue";
import { Transaction } from "../types";
import BouncingButton from "./BouncingButton.vue";
import { useTransactionManager, useTransactionMutations } from "../composables/useTransactions";
import { useCurrencies } from "../composables/useCurrencies";
import { useGlobalStore } from "../stores/globalStore";
import { ALL_CURRENCIES_FILTER, filterTransactionByCurrency, filterTransactionsByDateInterval, TransactionTypeItem } from "../utils/filters";
import { TransactionType } from "../types/TransactionType";
import FiltersAndFunctionsBar from "./FiltersAndFunctionsBar.vue";
import { useCategoryManager } from "../composables/useCategories";
import { OperationType } from "./OperationType";
import TransactionDialog from '../components/TransactionDialog.vue';
import CategoriesDialogList from '../components/CategoriesDialogList.vue';
import { getFormattedAmount } from "../utils/formaters";
import ConfirmationBtn from './ConfirmationBtn.vue';
import MyBtn from "./MyBtn.vue";
import MyDialog from "./MyDialog.vue";
import MyChip from "./MyChip.vue";

const  { data: currencies } = useCurrencies();
const { deleteTransaction: useDeleteTransaction } = useTransactionMutations()
const { transactions } = useTransactionManager()
const { categories } = useCategoryManager()
const store = useGlobalStore();

const headers = [
    { title: 'Date', align: 'center', key: 'date' },
    // { title: 'Income/Spend', align: 'center', key: 'sign' },
    { title: 'Amount', align: 'center', key: 'amount' },
    // { title: 'Currency', align: 'center', key: 'currency' },
    { title: 'Counterparty', align: 'center', key: 'counterparty' },
    { title: 'Location', align: 'center', key: 'location' },
    { title: 'Category', align: 'center', key: 'category' },
    { title: 'Description', align: 'center', key: 'description' },
    { title: 'Actions', align: 'center', key: 'actions' },
]

const emits = defineEmits<{
  (event: "add-item"): void;
  (event: "edit-item", item: Transaction, index: number): void;
  (event: "delete-item", index: number): void;
  (event: "download"): void;
}>();

// const filterFrom: Ref<undefined | string> = ref(undefined)
// const filterTo: Ref<undefined | string> = ref(undefined)

// const transactionTypes: TransactionTypeItem[] = [
//     { title: 'All', value: 'ALL' },
//     { title: 'Incoming', value: TransactionType.INCOMING },
//     { title: 'Outgoing', value: TransactionType.OUTGOING },
//   ]

// const transactionType = ref<TransactionType | 'ALL'>(store.transactionType);

const transactionMode = ref(OperationType.UPDATE);
const transactionDialog = ref(false)
// const selectedTransactionIndex = ref(0)
const selectedTransaction: Ref<Transaction | Omit<Transaction, 'id'> | undefined> = ref(undefined);

const updateTransaction = (transaction: Transaction, index: number) => {
  transactionMode.value = OperationType.UPDATE;
//   selectedTransactionIndex.value = index;
  selectedTransaction.value = transaction;
  transactionDialog.value = true;
}


// function transactionCurrencyUpdated (newValue: string) {
//     //  store.statsCurrencyFilter = newValue;
// }

const computedTransactions = computed(() => {
  console.log(transactions.value?.map(t => t.type));
  return transactions.value
      ? transactions.value
          .filter(t => filterTransactionsByDateInterval(t, store.filterFrom, store.filterTo))
          .filter(t => store.transactionType === 'All' || store.transactionType === t.type)
          .filter(t => store.statsCurrencyFilter === ALL_CURRENCIES_FILTER || store.statsCurrencyFilter === t.currency)
      : []
}
);

const pressed = ref(false);

const addItem = () => {
    emits("add-item");
}

const deleteItem = (index: number) => {
    // emits("delete-item", index);
    const transactionIdToBeDeleted = computedTransactions.value[index].id;
    if (transactionIdToBeDeleted) {
        console.log("Deleting transaction with id:", transactionIdToBeDeleted);
        useDeleteTransaction(transactionIdToBeDeleted);
    } else {
        console.log("Transaction deletion failed. Id is undefined");
        
    }
}

const downloadTransactionsList = () => {
    emits("download")
}


const categoriesDialog = ref(false)

const setTransactionForAdd = () => {
  const currency = currencies.value && currencies.value[0] ? currencies.value[0] : "";
  const category = categories.value && categories.value[0] ? categories.value[0] : undefined;
  selectedTransaction.value = 
  {
      createdAt: new Date(),
      amount: 0,
      currency: currency,
      organisation: "",
      location: "",
      category: category,
      description: "",
      type: TransactionType.OUTGOING,
    }
  transactionMode.value = OperationType.ADD;
  transactionDialog.value = true;
}



const manageCategories = () => {
    categoriesDialog.value = true;
}

</script>

<style scoped>


.table-section {
  display: flex;
  flex-direction: column;
  height: 100vh;
  border-top: 0px solid rgba(0, 0, 0, 0.08);
}

@media screen and (max-width: 200px) {
  .table-section {
    left: 256px;
    /* width: calc(100% - 100px); */
    /* left: 256px; */
    /* width: 100%; */
  }
}

.table-wrapper {
  flex-grow: 1;
  overflow: scroll;
  width: 100%;
}

.filter-text-field{
    height: 50px;
}

@media screen and (max-width: 400px) {
    .filter-text-field{
        height: 30px;
    }
}



.menu-item {
    margin-inline: 3px;
}




/* .shimmer-btn:hover {
  background-color: rgba(67, 198, 172, 0.25);
}

.shimmer-btn::after {
  content: "";
  position: absolute;
  top: -100%;
  left: -100%;
  width: 60%;
  height: 300%;
  background: linear-gradient(
    105deg,
    transparent,
    rgba(255, 255, 255, 0.35),
    transparent
  );
}

.shimmer-btn:hover::after {
  animation: shimmer 0.6s linear;
}

@keyframes shimmer {
  0% { left: -100%; }
  100% { left: 150%; }
} */


.mobile-list {
  flex: 1 1 0;
  min-height: 0;
  overflow-y: auto;
}

@media (max-width: 960px) {
  .table-section {
    height: calc(100vh - 50px - 112px - env(safe-area-inset-bottom));
    height: calc(100dvh - 50px - 112px - env(safe-area-inset-bottom));
    min-height: 0;
  }
}

.transaction-item {
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
}

.mobile-item-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.1fr) minmax(0, 0.9fr) auto auto;
  align-items: center;
  gap: 8px;
  width: 100%;
  min-width: 0;
}

.mobile-contact-date {
  display: flex;
  flex-direction: column;
  gap: 6px;
  min-width: 0;
}

.mobile-category {
  min-width: 0;
}

.transaction-item:last-child {
  border-bottom: none;
}

.dialog-backdrop {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.dialog-enter-active,
.dialog-leave-active {
  transition: opacity 0.2s ease;
}

.dialog-enter-from,
.dialog-leave-to {
  opacity: 0;
}

/* Content scale + fade */
.dialog-enter-active .dialog-content,
.dialog-leave-active .dialog-content {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.dialog-enter-from .dialog-content,
.dialog-leave-to .dialog-content {
  opacity: 0;
  transform: scale(0.95);
}

</style>
