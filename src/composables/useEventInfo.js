import { ref, watch } from 'vue'
import { useDictionariesStore } from '../stores/dictionaries.js'
import { isEmptyValue } from '../constants/api.js'
import { usePending } from './usePending.js'

export function useEventInfo(endpointKey, idGetter) {
  const store = useDictionariesStore()
  const eventInfo = ref(null)
  const { pending: loading, run } = usePending()
  let requestSeq = 0

  async function loadEventInfo(id) {
    const seq = ++requestSeq
    if (isEmptyValue(id)) {
      eventInfo.value = null
      return
    }
    await run(async () => {
      const row = await store.fetchRow(endpointKey, id)
      if (seq !== requestSeq) return
      eventInfo.value = row
    })
  }

  if (endpointKey && idGetter) {
    watch(idGetter, loadEventInfo, { immediate: true })
  }

  return { eventInfo, loading }
}
