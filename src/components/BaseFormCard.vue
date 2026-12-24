<template>
  <div class="form-card" :style="{ width: props.width + 'px', height: props.height + 'px' }">
    <!-- Header -->
    <div class="form-header">
      <slot name="header" />
    </div>

    <!-- Body -->
    <div class="form-body input-group">
      <slot name="body" />
    </div>

    <!-- Actions -->
    <div class="form-actions">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup lang="ts">
defineOptions({
  inheritAttrs: false
});

const props = defineProps<{
  width: number;
  height: number;
}>();

</script>

<style scoped>
/* .form-card {
  background: #fff;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
}

.form-header {
  padding: 16px;
  font-size: 18px;
  font-weight: 500;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
}

.form-body {
  background-color: whitesmoke;
  padding: 16px;
  overflow-y: auto;
  flex: 1;
}

.form-actions {
  background-color: whitesmoke;
  display: flex;
  justify-content: end;
  gap: 8px;
  padding: 8px 16px;
  border-top: 1px solid rgba(0, 0, 0, 0.08);
} */

 .form-card {
  background: #fff;
  border-radius: 4px;
  overflow: hidden;
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.1);
  display: flex;
  flex-direction: column;
  /* width: 350px;
  height: 500px; */
}

.form-header {
  padding: 14px;
  font-size: 18px;
  font-weight: 500;
  border-bottom: 1px solid rgba(0, 0, 0, 0.08);
  text-align: left !important; /* Override Vuetify centering */
  color: rgba(0, 0, 0, 0.87) !important; /* Override Vuetify color */
  background: transparent !important; /* Just in case */
  flex-shrink: 0;
}

.form-body {
  background-color: fff;
  padding: 14px;
  overflow-y: auto;
  max-height: 500px;
  flex: 1;
  min-height: 0;
}

.input-group {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.form-actions {
  background-color: fff;
  display: flex;
  justify-content: end;
  gap: 8px;
  padding: 14px 16px;
  flex-shrink: 0;
}
</style>