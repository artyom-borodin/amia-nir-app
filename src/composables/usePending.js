import { ref } from 'vue'

export function usePending() {
  const pending = ref(false)
  let activeCount = 0

  function syncPending() {
    pending.value = activeCount > 0
  }

  async function run(task) {
    activeCount += 1
    syncPending()
    try {
      return await task()
    } finally {
      activeCount -= 1
      syncPending()
    }
  }

  return { pending, run }
}
