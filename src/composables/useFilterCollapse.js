import { nextTick, onMounted, onUpdated, ref, watch } from 'vue'
import { VISIBLE_FILTERS, FILTER_EXTRA_CLASS } from '../constants/ui.js'

export function useFilterCollapse(gridRef, collapsed) {
  const hasExtra = ref(false)
  let lastChildCount = -1
  let lastHide = null

  function applyCollapse() {
    const grid = gridRef.value
    if (!grid) return
    const hide = !!collapsed.value
    if (grid.childElementCount === lastChildCount && hide === lastHide) return
    lastChildCount = grid.childElementCount
    lastHide = hide
    const items = grid.querySelectorAll('.el-form-item')
    const extra = items.length > VISIBLE_FILTERS
    if (hasExtra.value !== extra) hasExtra.value = extra
    items.forEach((el, i) => {
      el.classList.toggle(FILTER_EXTRA_CLASS, hide && i >= VISIBLE_FILTERS)
    })
  }

  onMounted(() => nextTick(applyCollapse))
  onUpdated(applyCollapse)
  watch(collapsed, applyCollapse)

  return { hasExtra }
}
