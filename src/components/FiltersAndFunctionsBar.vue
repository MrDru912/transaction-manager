<!-- FilterControls.vue -->
<template>
  <v-row no-gutters>
    <!-- Desktop -->
    <div class="controls-container d-none d-md-flex">
      <div class="desktop-actions">
        <MyBtn
          variant="text"
          color="var(--grey)"
          hover-color="var(--accent-color)"
          @click="filtersDialog = true"
        >
          <v-icon size="small">mdi-filter</v-icon>
          Filters
        </MyBtn>

        <MyBtn
          variant="text"
          color="var(--grey)"
          hover-color="var(--accent-color)"
          @click="$emit('manage-categories')"
        >
          <v-icon size="small">mdi-tag-multiple</v-icon>
          Categories
        </MyBtn>

        <MyBtn
          variant="text"
          color="var(--grey)"
          hover-color="var(--accent-color)"
          @click="$emit('download')"
        >
          <v-icon size="small">mdi-download</v-icon>
          Export
        </MyBtn>

        <MyBtn
          variant="filled"
          color="var(--grey)"
          hover-color="var(--accent-color)"
          @click="$emit('add-item')"
        >
          <v-icon size="small">mdi-plus</v-icon>
          Add Transaction
        </MyBtn>
      </div>
    </div>
  </v-row>

  <!-- Mobile -->
  <div class="mobile-action-buttons">
    <MyBtn
      variant="filled"
      color="var(--accent-color)"
      hover-color="var(--accent-color)"
      @click="filtersDialog = true"
    >
      <v-icon size="small">mdi-filter</v-icon>
      Filters
    </MyBtn>

    <v-menu>
      <template #activator="{ props }">
        <MyBtn
          v-bind="props"
          variant="filled"
          color="var(--accent-color)"
          hover-color="var(--accent-color)"
        >
          <v-icon size="small">mdi-menu</v-icon>
          Manage
        </MyBtn>
      </template>
      <v-list>
        <slot name="actions-mobile" />
      </v-list>
    </v-menu>
  </div>

  <!-- Dialogs injected by parent -->
  <slot name="dialogs" />

  <MyDialog v-model="filtersDialog">
    <FiltersDialog
      @close-form="filtersDialog = false"
    />
  </MyDialog>
</template>

<script setup lang="ts">
import { Ref, ref } from "vue";
import { Transaction } from "../types";
import { useCurrencies } from "../composables/useCurrencies";
import { useGlobalStore } from "../stores/globalStore";
import MyBtn from "./MyBtn.vue";
import FiltersDialog from "./FiltersDialog.vue";
import MyDialog from "./MyDialog.vue";

const { data: currencies } = useCurrencies();
const store = useGlobalStore();

const emits = defineEmits<{
  (event: "add-item"): void;
  (event: "edit-item", item: Transaction, index: number): void;
  (event: "delete-item", index: number): void;
  (event: "manage-categories"): void;
  (event: "download"): void;
}>();

const filtersDialog = ref(false);
</script>

<style scoped>
.mobile-action-buttons {
  display: none;
}

@media (max-width: 600px) {
  .mobile-action-buttons {
    position: fixed;
    left: 12px;
    bottom: calc(64px + env(safe-area-inset-bottom));
    z-index: 30;
    height: 48px;
    display: flex;
    align-items: center;
    gap: 8px;
    pointer-events: auto;
  }
}
</style>

<style scoped>
.controls-container {
  gap: 8px;
  padding: 8px;
  background-color: #ffffff;
}

.desktop-actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.menu-item {
  margin-inline: 3px;
}
</style>