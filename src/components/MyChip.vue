<template>
  <v-chip :color="color" size="small" variant="tonal">
    {{ label }}
  </v-chip>
</template>

<script setup lang="ts">
defineProps<{
  label: string;
  color: string;
}>();
</script>

<style scoped></style>