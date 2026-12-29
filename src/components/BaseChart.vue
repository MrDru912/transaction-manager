<script setup lang="ts">
import VChart from 'vue-echarts'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { BarChart, LineChart, PieChart } from 'echarts/charts'
import { GridComponent, TooltipComponent, LegendComponent } from 'echarts/components'
import type { EChartsCoreOption } from 'echarts/core'

use([CanvasRenderer, BarChart, LineChart, PieChart, GridComponent, TooltipComponent, LegendComponent])

defineProps<{ option: EChartsCoreOption; loading?: boolean }>()
</script>

<template>
  <VChart :option="option" :loading="loading" autoresize style="width: 100%; height: 100%; min-height: 0" />
</template>