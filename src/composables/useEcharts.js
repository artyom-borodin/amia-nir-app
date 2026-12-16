import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { WINDOW_RESIZE_EVT } from '../constants/ui.js'
import { loadEcharts } from '../utils/loadEcharts.js'

export function useEcharts(chartRef, dataRef, itemsRef, chartOption) {
  let chart = null
  let disposed = false
  const loadError = ref(false)
  const chartLoading = ref(false)

  function destroyChart() {
    if (chart) {
      chart.dispose()
      chart = null
    }
  }

  function canRender() {
    return !disposed && chartRef.value && itemsRef.value.length
  }

  async function renderChart() {
    chartLoading.value = true
    try {
      if (!canRender()) {
        destroyChart()
        return
      }
      const echarts = await loadEcharts()
      if (!canRender()) {
        destroyChart()
        return
      }
      if (!echarts) {
        loadError.value = true
        destroyChart()
        return
      }
      try {
        if (!chart) {
          chart = echarts.init(chartRef.value)
        }
        chart.setOption(chartOption.value, true)
        loadError.value = false
      } catch (error) {
        console.error('[echarts] failed to render', error)
        loadError.value = true
        destroyChart()
      }
    } finally {
      chartLoading.value = false
    }
  }

  let resizeFrame = null

  function onResize() {
    if (resizeFrame !== null) return
    resizeFrame = requestAnimationFrame(() => {
      resizeFrame = null
      if (chart) chart.resize()
    })
  }

  watch(
    () => dataRef.value,
    () => {
      nextTick(() => renderChart())
    }
  )

  onMounted(() => {
    window.addEventListener(WINDOW_RESIZE_EVT, onResize)
    loadEcharts()
    if (dataRef.value) renderChart()
  })

  onBeforeUnmount(() => {
    disposed = true
    window.removeEventListener(WINDOW_RESIZE_EVT, onResize)
    if (resizeFrame !== null) cancelAnimationFrame(resizeFrame)
    destroyChart()
  })

  return { loadError, chartLoading }
}
