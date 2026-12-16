let echartsPromise = null

export function loadEcharts() {
  if (!echartsPromise) {
    echartsPromise = (async () => {
      const echarts = await import('echarts/core')
      const { LineChart, BarChart } = await import('echarts/charts')
      const { GridComponent, TooltipComponent, LegendComponent } = await import('echarts/components')
      const { CanvasRenderer } = await import('echarts/renderers')
      echarts.use([LineChart, BarChart, GridComponent, TooltipComponent, LegendComponent, CanvasRenderer])
      return echarts
    })().catch((error) => {
      echartsPromise = null
      console.error('[echarts] failed to load', error)
      return null
    })
  }
  return echartsPromise
}
