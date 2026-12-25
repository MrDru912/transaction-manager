<template>
  <div class="select-wrapper" ref="selectRef">
    <label v-if="label" class="select-label">{{ label }}</label>
    
    <div
      class="select-trigger"
      :class="{ 'is-open': isOpen, 'is-focused': isOpen }"
      @click="toggleDropdown"
    >
      <input
        class="select-value"
        ref="searchInput"
        :value="isOpen && searchQuery !== null ? searchQuery : displayValue"
        @input="updateSearchQuery"
        @click.stop="openDropdown"
        style="width: 30px;"
      />

      <svg class="select-icon" :class="{ 'is-open': isOpen }" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <polyline points="6 9 12 15 18 9"></polyline>
      </svg>
    </div>
    
    <div class="select-underline" :class="{ 'is-focused': isOpen }"></div>
    <!-- Teleport dropdown outside the form hierarchy -->
    <Teleport to="body" v-if="isOpen">
      <div 
        class="select-dropdown" 
        :style="{ ...dropdownStyle, ...dropdownPosition, zIndex: currentZIndex }"
      >
        <div class="select-items">
          <button
            v-for="(item, index) in searchFilteredItems"
            :key="index"
            type="button"
            class="select-item"
            :class="{ 'is-selected': isSelected(item) }"
            @click="selectItem(item)"
          >
            {{ getItemLabel(item) }}
          </button>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, nextTick, onMounted, onUnmounted } from 'vue';

const props = withDefaults(defineProps<{
  modelValue: any;
  items: any[];
  label?: string;
  itemTitle?: string;
  itemValue?: string;
  returnObject?: boolean;
  maxHeight?: number | string;
}>(), {
  maxHeight: 240,
});

const emit = defineEmits(['update:modelValue']);

const selectRef = ref<HTMLElement | null>(null);
const searchInput = ref<HTMLInputElement | null>(null);
const isOpen = ref(false);
let globalZIndex = 1000; // Track global z-index

const dropdownStyle = computed(() => {
  const height = typeof props.maxHeight === 'number' 
    ? `${props.maxHeight}px` 
    : props.maxHeight;
  
  return {
    maxHeight: height,
  };
});

const searchQuery = ref<string | null>(null);

const searchFilteredItems = computed(() => {
  if (!props.items) return [];
  const query = searchQuery.value?.trim().toLowerCase();
  if (!query) return props.items;
  return props.items.filter(item => {
    const label = getItemLabel(item).toLowerCase();
    return label.includes(query);
  });
});

// Calculate position relative to viewport
const dropdownPosition = computed(() => {
  if (!selectRef.value || !isOpen.value) return {};
  
  const rect = selectRef.value.getBoundingClientRect();
  return {
    position: 'fixed',
    top: `${rect.bottom + 4}px`,
    left: `${rect.left}px`,
    width: `${rect.width}px`,
  };
});

// Track z-index - increment on each open
const currentZIndex = ref(1000);

const getItemLabel = (item: any) => {
  if (typeof item === 'object' && props.itemTitle) {
    return item[props.itemTitle];
  }
  return String(item);
};

const getItemValue = (item: any) => {
  if (typeof item === 'object' && props.itemValue) {
    return item[props.itemValue];
  }
  return item;
};

const displayValue = computed(() => {
  const selectedItem = props.items.find(item => getItemValue(item) === props.modelValue);
  return selectedItem ? getItemLabel(selectedItem) : String(props.modelValue ?? '');
});

const updateSearchQuery = (event: Event) => {
  searchQuery.value = (event.target as HTMLInputElement).value;
};

const isSelected = (item: any) => {
  if (props.returnObject) {
    return JSON.stringify(props.modelValue) === JSON.stringify(item);
  }
  
  const itemVal = getItemValue(item);
  const currentVal = typeof props.modelValue === 'object' && props.itemValue
    ? props.modelValue[props.itemValue]
    : props.modelValue;
  
  return itemVal === currentVal;
};

const openDropdown = () => {
  if (!isOpen.value) {
    searchQuery.value = null;
    document.querySelectorAll('.select-wrapper').forEach(el => {
      if (el !== selectRef.value) {
        const trigger = el.querySelector('.select-trigger') as HTMLButtonElement;
        if (trigger?.classList.contains('is-open')) {
          trigger.click(); // Trigger click to close
        }
      }
    });

    globalZIndex += 10; // Increment z-index for new dropdown
    currentZIndex.value = globalZIndex;
    isOpen.value = true;
    nextTick(() => {
      searchInput.value?.focus();
      searchInput.value?.select();
    });
  }
};

const toggleDropdown = () => {
  if (isOpen.value) {
    isOpen.value = false;
    searchQuery.value = null;
  } else {
    openDropdown();
  }
};

const selectItem = (item: any) => {
  if (props.returnObject) {
    emit('update:modelValue', item);
  } else {
    emit('update:modelValue', getItemValue(item));
  }
  isOpen.value = false;
  searchQuery.value = null;
};

const handleClickOutside = (event: MouseEvent) => {
  if (selectRef.value && !selectRef.value.contains(event.target as Node)) {
    isOpen.value = false;
    searchQuery.value = null;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onUnmounted(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<style scoped>
.select-wrapper {
  display: flex;
  flex-direction: column;
  gap: 4px;
  position: relative;
}

.select-label {
  font-size: 12px;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.6);
}

.select-trigger {
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  padding: 8px 0;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.87);
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-align: left;
  outline: none;
  transition: border-color 0.2s ease;
}

.select-trigger:hover {
  border-bottom-color: rgba(0, 0, 0, 0.3);
}

.select-trigger.is-focused {
  border-bottom-color: transparent;
}

.select-value {
  flex: 1;
  min-width: 0;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 0;
  outline: none;
  appearance: none;
  background: transparent;
  color: inherit;
  font: inherit;
  line-height: inherit;
}

.select-icon {
  transition: transform 0.2s ease;
  color: rgba(0, 0, 0, 0.54);
}

.select-icon.is-open {
  transform: rotate(180deg);
}

.select-underline {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background-color: var(--accent-color);
  transform: scaleX(0);
  transition: transform 0.2s ease;
}

.select-underline.is-focused {
  transform: scaleX(1);
}

.select-dropdown {
  background: white;
  border-radius: 2px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  overflow: hidden;
  overflow-y: auto;
}

.select-items {
  overflow-y: auto;
  overflow-x: hidden;
}

.select-item {
  width: 100%;
  padding: 10px 12px;
  background: transparent;
  border: none;
  border-bottom: 1px solid rgba(0, 0, 0, 0.06);
  text-align: left;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.87);
  cursor: pointer;
  transition: background-color 0.15s ease;
}

.select-item:last-child {
  border-bottom: none;
}

.select-item:hover {
  background-color: rgba(0, 0, 0, 0.04);
}

.select-item.is-selected {
  background-color: rgba(0, 0, 0, 0.08);
  font-weight: 500;
}

@media (prefers-color-scheme: dark) {
  .select-label {
    color: rgba(255, 255, 255, 0.6);
  }
  
  .select-trigger {
    color: rgba(255, 255, 255, 0.87);
    border-bottom-color: rgba(255, 255, 255, 0.12);
  }
  
  .select-trigger:hover {
    border-bottom-color: rgba(255, 255, 255, 0.3);
  }
  
  .select-icon {
    color: rgba(255, 255, 255, 0.54);
  }
  
  .select-dropdown {
    background: #2a2a2a;
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.5);
  }
  
  .select-item {
    color: rgba(255, 255, 255, 0.87);
    border-bottom-color: rgba(255, 255, 255, 0.06);
  }
  
  .select-item:hover {
    background-color: rgba(255, 255, 255, 0.08);
  }
  
  .select-item.is-selected {
    background-color: rgba(255, 255, 255, 0.12);
  }
}
</style>