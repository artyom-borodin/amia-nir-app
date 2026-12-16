import { ref, watch } from 'vue'
import { STORAGE_SIDEBAR_WIDTH_KEY, STORAGE_SIDEBAR_COLLAPSED_KEY } from '../constants/api.js'
import { SIDEBAR_MIN_WIDTH, SIDEBAR_WIDTH_VAR } from '../constants/ui.js'
import { getCollapsedFlag, setCollapsedFlag, getWidthValue, writeStorage, removeStorage } from '../utils/storage.js'
import { usePointerDrag } from './usePointerDrag.js'

export function useSidebarResize() {
  const collapsed = ref(getCollapsedFlag(STORAGE_SIDEBAR_COLLAPSED_KEY))
  const customW = ref(getWidthValue(STORAGE_SIDEBAR_WIDTH_KEY))
  const hoverResizer = ref(false)
  const dragResizer = ref(false)

  watch(
    customW,
    (v) => {
      if (v > SIDEBAR_MIN_WIDTH) document.documentElement.style.setProperty(SIDEBAR_WIDTH_VAR, v + 'px')
      else document.documentElement.style.removeProperty(SIDEBAR_WIDTH_VAR)
    },
    { immediate: true }
  )

  function setCollapsed(v) {
    collapsed.value = v
    setCollapsedFlag(STORAGE_SIDEBAR_COLLAPSED_KEY, v)
  }

  function onCollapse() {
    setCollapsed(true)
  }

  function onExpand() {
    setCollapsed(false)
  }

  const { startDrag } = usePointerDrag()

  function onResizeStart(e) {
    const asideEl = e.currentTarget.parentElement
    const startX = e.clientX
    const startW = asideEl ? asideEl.getBoundingClientRect().width : SIDEBAR_MIN_WIDTH
    dragResizer.value = true
    startDrag(e, {
      onMoveApply: (clientX) => {
        customW.value = Math.max(SIDEBAR_MIN_WIDTH, Math.round(startW + clientX - startX))
      },
      onUp: () => {
        dragResizer.value = false
        if (customW.value > SIDEBAR_MIN_WIDTH) writeWidth()
      }
    })
  }

  function writeWidth() {
    writeStorage(STORAGE_SIDEBAR_WIDTH_KEY, String(customW.value))
  }

  function onResizeReset() {
    customW.value = SIDEBAR_MIN_WIDTH
    removeStorage(STORAGE_SIDEBAR_WIDTH_KEY)
  }

  return {
    collapsed,
    hoverResizer,
    dragResizer,
    onCollapse,
    onExpand,
    onResizeStart,
    onResizeReset
  }
}
