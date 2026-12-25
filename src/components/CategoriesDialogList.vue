<template>
    <BaseFormCard :width="350" :height="450">
    <template #header>
      <span style="background-color:var(--accent-bg-color) !important; padding: 8px 12px;">
        Manage categories
      </span>
    </template>
    <template #body>
      <div
        v-for="(category, i) in categories"
        :key="i"
        class="category-row"
      >
        <MyInput 
          variant="solo"
          v-model="categories[i].name"
          :disabled="true"
          placeholder="Category name"
          background-color="#f5f5f5"
        />

      <!-- <MyBtn type="button" variant="filled" color="#555555" hover-color="#7C3AED " :width="60" @click="updateCategory(i)">
                  <v-icon icon="mdi-pencil" size="large" />
      </MyBtn> -->
                  <MyBtn 
  color="var(--accent-color)" 
  variant="text" 
  height="40px" 
  width="64px"
  class="ma-0 mr-0"
  @click="updateCategory(i)"
>
                    <v-icon icon="mdi-pencil" size="large" />
</MyBtn>

      <!-- <MyBtn variant="text" color="#e57373" :width="50" :height="50" @click="$emit('close-form')">
          <v-icon icon="mdi-delete" size="large" />
      </MyBtn> -->
                        <ConfirmationBtn
                    variant="delete"
                    tooltip="Permanently delete this item"
                    height="40px" 
                    width="64px"
                    @delete="deleteCategory(i)"
                    :delete-duration="800">
                    <v-icon size="large">mdi-delete</v-icon>
                  </ConfirmationBtn>

      </div>

      <div v-if="categories.length === 0" class="empty-state">
        No categories yet. Add one below.
      </div>
    </template>
    <template #actions>
      <MyBtn type="button" variant="outlined" color="#e57373" :width="60" @click="$emit('close-form')">Cancel</MyBtn>
      <MyBtn type="button" variant="filled" color="var(--grey)" hover-color="var(--accent-color) " :width="60" @click="addCategory">Add category</MyBtn>
    </template>
  </BaseFormCard>

    <!-- <v-dialog v-model="categoryDialog" width="350px" height="300px">
      <CategoryDialog
        :category="selectedCategory"
        :operation-type="operationType"
        @close-form="categoryDialog = false"
      />
    </v-dialog> -->
  
  <MyDialog v-model="categoryDialog" nested>
      <CategoryDialog
        :category="selectedCategory"
        :operation-type="operationType"
        @close-form="categoryDialog = false"
      />
  </MyDialog> 
</template>


<script setup lang="ts">
import { ref } from "vue";
import BouncingButton from "./BouncingButton.vue";
import CategoryDialog from "./CategoryDialog.vue";
import { OperationType } from "./OperationType";
import { useCategoryMutations } from "../composables/useCategories";
import { Category, Transaction } from "../types";
import MyBtn from "./MyBtn.vue";
import MyInput from "./MyInput.vue";
import MyDialog from "./MyDialog.vue";
import BaseFormCard from "./BaseFormCard.vue";
import ConfirmationBtn from './ConfirmationBtn.vue';

// const transactionsStore = useTransactionsStore();
// const store = useCategoryStore();
const { deleteCategory: useDeleteCategory } = useCategoryMutations();


const props = withDefaults(
  defineProps<{
    transactions?: Transaction[];
    categories?: Category[];
  }>(),
  {
    transactions: () => [],
    categories: () => [],
  },
);


const emits = defineEmits<{
(event: "close-form"): void;
}>();

const categoryDialog = ref(false);
const selectedCategory = ref();
const operationType = ref(OperationType.ADD)

const addCategory = () => {
  selectedCategory.value = undefined;
  operationType.value = OperationType.ADD;
  categoryDialog.value = true;
}

const updateCategory = (index: number) => {
  selectedCategory.value = props.categories[index];
  operationType.value = OperationType.UPDATE;
  categoryDialog.value = true;
}

const deleteCategory = async (index: number) => {
    const usedCategory = props.transactions.find(t => t.category.id == props.categories[index].id);
    const categoryToBeDeteletedId = props.categories[index].id;
    if (usedCategory === undefined && categoryToBeDeteletedId){
        await useDeleteCategory(categoryToBeDeteletedId);
    } else {
        alert(`This category cannot be deleted since it is being used. Some transaction must be assigned to it.`)
    }
}

</script>


<style scoped>
/* .form-card {
  background: #fff;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  width: 350px;
  height: 500px;
}

.form-header {
  padding: 10px;
  font-size: 18px;
  font-weight: 500;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  text-align: left !important;
  color: rgba(0, 0, 0, 0.87) !important;
  background: transparent !important;
}

.form-body {
  background-color: fff;
  padding: 12px;
  overflow-y: auto;
  max-height: 500px;
}

.form-actions {
  background-color: fff;
  display: flex;
  justify-content: end;
  gap: 8px;
  padding: 8px 16px;
} */

.form-grid {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.category-row {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 6px;
  border-radius: 4px;
  background-color: rgba(0, 0, 0, 0.04);
}

.category-field {
  flex: 1;
}

.empty-state {
  text-align: center;
  color: #aaa;
  font-size: 0.9rem;
  padding: 16px 0;
}

</style>