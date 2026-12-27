<template>
  <button
    v-bind="$attrs"
    class="fluid-btn"
    :class="[`variant-${variant}`, { 'is-pressed': pressed, 'is-releasing': releasing }]"
    :style="buttonStyle"
    :title="tooltip"
    @mousedown="handleMouseDown"
    @mouseup="handleMouseUp"
    @mouseleave="handleMouseLeave"
  >
    <span class="btn-content">
      <slot />
    </span>
  </button>
</template>

<script setup lang="ts">
import { ref, computed } from "vue";

const props = withDefaults(defineProps<{
  variant?: 'text' | 'outlined' | 'filled';
  color?: string;
  hoverColor?: string;
  width?: string | number;
  height?: string | number;
  tooltip?: string;
}>(), {
  variant: 'text',
  height: 36,
});

defineOptions({
  inheritAttrs: false
})

const pressed = ref(false);
const releasing = ref(false);
let releaseTimer: number | null = null;

const colorRgb = computed(() => {
  if (!props.color) return null;
  const hex = props.color.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
});

const hoverColorRgb = computed(() => {
  if (!props.hoverColor) return null;
  const hex = props.hoverColor.replace('#', '');
  const r = parseInt(hex.substring(0, 2), 16);
  const g = parseInt(hex.substring(2, 4), 16);
  const b = parseInt(hex.substring(4, 6), 16);
  return `${r}, ${g}, ${b}`;
});

const darkenColor = (hex: string, percent: number = 15): string => {
  if (hex.startsWith('var(')) {
    return `color-mix(in srgb, ${hex} ${100 - percent}%, black)`;
  }

  const rgb = hex.replace('#', '');
  const r = parseInt(rgb.substring(0, 2), 16);
  const g = parseInt(rgb.substring(2, 4), 16);
  const b = parseInt(rgb.substring(4, 6), 16);
  
  const darken = (val: number) => Math.max(0, Math.floor(val * (1 - percent / 100)));
  
  const newR = darken(r).toString(16).padStart(2, '0');
  const newG = darken(g).toString(16).padStart(2, '0');
  const newB = darken(b).toString(16).padStart(2, '0');
  
  return `#${newR}${newG}${newB}`;
};

const buttonStyle = computed(() => {
  const style: Record<string, string> = {
    height: typeof props.height === 'number' ? `${props.height}px` : props.height,
    width: props.width 
      ? (typeof props.width === 'number' ? `${props.width}px` : props.width)
      : 'fit-content',
  };

  if (props.color) {
    const rgb = colorRgb.value;
    
    if (props.variant === 'text')
    {
      // style.color = props.color;
      // style.backgroundColor = `rgba(${rgb}, 0.05)`;
      console.log(hoverColorRgb.value + " " + colorRgb.value);
      
      style['--base-color'] = props.color;
      style['--hover-bg-color'] = `var(--accent-bg-color)`;
      style['--hover-color'] = props.hoverColor ?? props.color!;
      style['--pressed-bg-color'] = `rgba(${hoverColorRgb.value ?? rgb}, 0.15)`;
    }
    else if (props.variant === 'outlined') {
      style.borderColor = `rgba(${rgb}, 0.3)`;
      style.backgroundColor = `rgba(${rgb}, 0.05)`;
      style.color = props.color;
      
      // ← ADDED THESE THREE LINES
      style['--hover-bg-color'] = `rgba(${rgb}, 0.1)`;
      style['--pressed-bg-color'] = `rgba(${rgb}, 0.15)`;
      style['--hover-border-color'] = `rgba(${rgb}, 0.5)`;
    }
    else if (props.variant === 'filled')
    {
      style.backgroundColor = props.color;
      style.color = 'white';
      
      const finalHoverColor = props.hoverColor || darkenColor(props.color, 15);
      style['--hover-bg-color'] = finalHoverColor;
      style['--pressed-bg-color'] = darkenColor(finalHoverColor, 20);
    }
  }

  return style;
});

const handleMouseDown = () => {
  if (releaseTimer) {
    clearTimeout(releaseTimer);
    releaseTimer = null;
  }
  pressed.value = true;
  releasing.value = false;
};

const handleMouseUp = () => {
  pressed.value = false;
  releasing.value = true;
  
  // Keep the button in a "stable" state for a brief moment
  releaseTimer = window.setTimeout(() => {
    releasing.value = false;
  }, 100); // 100ms delay before returning to normal
};

const handleMouseLeave = () => {
  pressed.value = false;
  releasing.value = false;
  if (releaseTimer) {
    clearTimeout(releaseTimer);
    releaseTimer = null;
  }
};
</script>

<style scoped>
.fluid-btn {
  position: relative;
  overflow: hidden;
  padding: 0 10px;
  border: none;
  border-radius: 2px;
  background-color: transparent;
  color: rgba(0, 0, 0, 0.87);
  font-size: 12px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.15s ease, color 0.2s ease;
  
  width: auto;
  min-width: min-content;
  white-space: nowrap;
  transform-origin: center;
}

.variant-text {
  background-color: transparent;
  color: var(--base-color, rgba(0, 0, 0, 0.87));
}

.variant-text:hover {
  /* background-color: rgba(0, 0, 0, 0.06); */
    background-color: var(--hover-bg-color, rgba(0, 0, 0, 0.06));
  color: var(--hover-color, var(--base-color, rgba(0, 0, 0, 0.87)));
  transform: scale(1.04);
}

.variant-text.is-pressed {
  background-color: var(--pressed-bg-color, rgba(0, 0, 0, 0.12));
  transform: scale(0.96);
}

.variant-text.is-releasing {
  transform: scale(1.02);
}

.variant-outlined {
  /* border: 1px solid rgba(0, 0, 0, 0.12); */
  background-color: rgba(0, 0, 0, 0.02);
}

.variant-outlined:hover {
  background-color: var(--hover-bg-color, rgba(0, 0, 0, 0.06)) !important;
  border-color: var(--hover-border-color, rgba(0, 0, 0, 0.12)) !important;
  transform: scale(1.04);
}

.variant-outlined.is-pressed {
  background-color: var(--pressed-bg-color, rgba(0, 0, 0, 0.1)) !important;
  transform: scale(0.96);
}

.variant-outlined.is-releasing {
  transform: scale(1.02);
}

.variant-filled {
  background-color: rgba(0, 0, 0, 0.87);
  color: white;
}

.variant-filled:hover {
  background-color: var(--hover-bg-color, rgba(0, 0, 0, 0.95)) !important;
  color: white !important;
  transform: scale(1.04);
}

.variant-filled.is-pressed {
  background-color: var(--pressed-bg-color, rgba(0, 0, 0, 0.75)) !important;
  transform: scale(0.96);
}

.variant-filled.is-releasing {
  transform: scale(1.02);
}

.btn-content {
  display: inline-flex;
  align-items: center;
  gap: 6px;
}

@media (prefers-color-scheme: dark) {
  .fluid-btn {
    color: rgba(255, 255, 255, 0.87);
  }
  
  /* .variant-text:hover {
    background-color: rgba(255, 255, 255, 0.08);
  }
  
  .variant-text.is-pressed {
    background-color: rgba(255, 255, 255, 0.15);
  } */
  
  .variant-outlined {
    border-color: rgba(255, 255, 255, 0.12);
    background-color: rgba(255, 255, 255, 0.02);
  }
  
  .variant-outlined:hover {
    background-color: rgba(255, 255, 255, 0.08);
  }
  
  .variant-outlined.is-pressed {
    background-color: rgba(255, 255, 255, 0.15);
  }
  
  .variant-filled {
    background-color: rgba(255, 255, 255, 0.87);
    color: rgba(0, 0, 0, 0.87);
  }
}
</style>