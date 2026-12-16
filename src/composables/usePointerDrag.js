import { onBeforeUnmount } from 'vue'
import { POINTER_MOVE_EVT, POINTER_UP_EVT } from '../constants/ui.js'

export function usePointerDrag() {
  let activeDrag = null

  onBeforeUnmount(() => {
    if (activeDrag) activeDrag()
  })

  function startDrag(e, { onMoveApply, onUp }) {
    e.preventDefault()
    let moveFrame = null
    let lastClientX = e.clientX
    const applyMove = () => {
      moveFrame = null
      onMoveApply(lastClientX)
    }
    const onMove = (ev) => {
      lastClientX = ev.clientX
      if (moveFrame === null) moveFrame = requestAnimationFrame(applyMove)
    }
    const stop = () => {
      if (moveFrame !== null) {
        cancelAnimationFrame(moveFrame)
        applyMove()
      }
      window.removeEventListener(POINTER_MOVE_EVT, onMove)
      window.removeEventListener(POINTER_UP_EVT, stop)
      onUp()
      activeDrag = null
    }
    activeDrag = stop
    window.addEventListener(POINTER_MOVE_EVT, onMove)
    window.addEventListener(POINTER_UP_EVT, stop)
  }

  return { startDrag }
}
