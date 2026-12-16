import { onBeforeUnmount } from 'vue'
import { POPOVER_SHOW_AFTER_MS } from '../constants/ui.js'
import { useDictionariesStore } from '../stores/dictionaries.js'

export function useCardPrefetch(getRefs) {
  const store = useDictionariesStore()
  let prefetchTimer = null

  function cancelPrefetch() {
    if (prefetchTimer !== null) {
      clearTimeout(prefetchTimer)
      prefetchTimer = null
    }
  }

  function prefetchCard() {
    cancelPrefetch()
    prefetchTimer = setTimeout(() => {
      prefetchTimer = null
      for (const ref of getRefs()) {
        store.ensureCard(ref.endpoint, ref.id)
      }
    }, POPOVER_SHOW_AFTER_MS)
  }

  onBeforeUnmount(cancelPrefetch)

  return { prefetchCard, cancelPrefetch }
}
