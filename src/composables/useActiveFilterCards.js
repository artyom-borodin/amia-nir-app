import { watch } from 'vue'
import { FIELD_TYPES } from '../constants/fieldTypes.js'
import { isEmptyValue } from '../constants/api.js'
import { useDictionariesStore } from '../stores/dictionaries.js'

export function useActiveFilterCards(props) {
  const store = useDictionariesStore()

  watch(
    () => props.filters,
    () => {
      for (const f of props.filterDefs || []) {
        if (f.type !== FIELD_TYPES.REF) continue
        const endpoint = f.ref
        const value = props.filters?.[f.prop]
        if (endpoint && !isEmptyValue(value)) store.ensureCard(endpoint, value)
      }
    },
    { deep: true, immediate: true }
  )
}
