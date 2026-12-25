<template>
  <BaseFormCard :width="250" :height="278">
    <template #header>
      {{ formHeader }}
    </template>
    <template #body>
        <MyInput 
          label="Name" 
          v-model="categoryName" 
          placeholder="Groceries"
        />
        <MyInput 
          label="Description" 
          v-model="categoryDescription" 
          placeholder="Spends on groceries, food, drinks etc."
        />
    </template>
    <template #actions>
        <MyBtn type="button" variant="outlined" color="#e57373" :width="60" @click="$emit('close-form')">Cancel</MyBtn>
        <MyBtn type="submit" variant="filled" color="var(--grey)" hover-color="var(--accent-color)" @click="saveCategory" :width="60">Save</MyBtn>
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

const { addCategory: useAddcategory, updateCategory: useUpdateCategory } = useCategoryMutations();

const props = withDefaults(
  defineProps<{
    category?: Category;
    index?: number;
    operationType?: OperationType;
  }>(),
  {
    category: () => ({
      id: undefined,
      name: "",
      description: "",
    }),
    transactionIndex: undefined,
    operationType: OperationType.ADD,
  },
);

const categoryName = ref(props.category.name);
const categoryDescription = ref(props.category.description);

const emits = defineEmits<{
(event: "add-category", category: Omit<Category, 'id'>): void;
(event: "update-category", category: Category): void;
(event: "close-form"): void;
}>();

const formHeader = computed(() => {
  return props.operationType === OperationType.ADD ? "Add category" : "Update category";
});

const itemDialog = ref(false);

function saveCategory() {
  if (props.operationType === OperationType.ADD) {
    addCategory();
  } else if (props.operationType === OperationType.UPDATE) {
    updateCategory();
  }
}

const validateCategory = () => {
  if (!categoryName.value.trim()) {
    alert('Category name cannot be empty.');
    return false;
  }
  return true;
};

const addCategory = async () => {
  if (!validateCategory()) return;

  const newCategory: Omit<Category, "id"> = {
    name: categoryName.value,
    description: categoryDescription.value,
  }
  await useAddcategory(newCategory);
  closeForm();
}

const updateCategory = async () => {
  if (!validateCategory()) return;
  
  const updatedCategory: Category = {
    id: props.category.id,
    name: categoryName.value,
    description: categoryDescription.value,
  }
  await useUpdateCategory(updatedCategory);
  closeForm();
}

const closeForm = () => {
  emits('close-form');
}

// const deleteCategory = (index: number) => {
//     const usedCategory = store.categories.find(t => t.id == store.categories[index].id);
//     if (usedCategory === undefined){
//         store.categories.splice(index, 1); 
//     } else {
//         alert(`This category cannot be deleted since it is being used. Some transaction must be assigned to it.`)
//     }
// }

</script>


<style scoped>


</style>