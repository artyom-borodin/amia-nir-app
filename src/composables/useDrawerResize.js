import { computed, ref } from 'vue'
import { DRAWER_MIN_WIDTH, DRAWER_MAX_WIDTH_RATIO } from '../constants/ui.js'
import { getWidthValue, writeStorage, removeStorage } from '../utils/storage.js'
import { usePointerDrag } from './usePointerDrag.js'

export function useDrawerResize(storageKey) {
  const customW = ref(getWidthValue(storageKey, DRAWER_MIN_WIDTH))
  const hoverResizer = ref(false)
  const dragResizer = ref(false)

  const drawerSize = computed(() => (customW.value > DRAWER_MIN_WIDTH ? clampWidth(customW.value) + 'px' : ''))

  function clampWidth(v) {
    const max = Math.round(window.innerWidth * DRAWER_MAX_WIDTH_RATIO)
    return Math.min(Math.max(DRAWER_MIN_WIDTH, Math.round(v)), max)
  }

  const { startDrag } = usePointerDrag()

  function onResizeStart(e) {
    const drawerEl = e.currentTarget.closest('.el-drawer')
    const startX = e.clientX
    const startW = drawerEl ? drawerEl.getBoundingClientRect().width : customW.value
    dragResizer.value = true
    startDrag(e, {
      onMoveApply: (clientX) => {
        customW.value = clampWidth(startW - (clientX - startX))
      },
      onUp: () => {
        dragResizer.value = false
        writeStorage(storageKey, String(customW.value))
      }
    })
  }

  function onResizeReset() {
    customW.value = DRAWER_MIN_WIDTH
    removeStorage(storageKey)
  }

  return { drawerSize, hoverResizer, dragResizer, onResizeStart, onResizeReset }
}
