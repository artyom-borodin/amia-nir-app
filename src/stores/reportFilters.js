import { defineStore } from 'pinia'
import { defaultPeriod } from '../constants/periods.js'
import { REPORT_FILTER_DEFS } from '../constants/reports.js'
import { encodeDiploma } from '../constants/diploma.js'
import { QUERY_SEARCH } from '../constants/api.js'

import { STORE_REPORT_FILTERS } from '../constants/stores.js'

const EMPTY_FILTER_VALUE = ''

const FILTER_FIELD_NAMES = [
  ...REPORT_FILTER_DEFS.map((f) => f.prop),
  ...Object.keys(encodeDiploma('')),
  QUERY_SEARCH
]

export function defaultFilters() {
  return Object.fromEntries(FILTER_FIELD_NAMES.map((k) => [k, EMPTY_FILTER_VALUE]))
}

function makeDefaultEntry() {
  return { period: defaultPeriod(), filters: defaultFilters() }
}

export const useReportFiltersStore = defineStore(STORE_REPORT_FILTERS, {
  state: () => ({
    byKind: {}
  }),
  actions: {
    ensure(kind) {
      if (!this.byKind[kind]) {
        this.byKind[kind] = makeDefaultEntry()
      }
      return this.byKind[kind]
    },
    setPeriod(kind, period) {
      this.ensure(kind).period = { ...period }
    },
    setFilters(kind, filters) {
      this.ensure(kind).filters = { ...filters }
    },
    reset(kind) {
      this.byKind[kind] = makeDefaultEntry()
    }
  }
})
