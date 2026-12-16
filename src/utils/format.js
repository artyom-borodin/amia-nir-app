import { TEXT_YES, TEXT_NO, TEXT_SEARCH_ALL } from '../constants/texts.js'
import { LIST_JOINER, KV_JOINER } from '../constants/formats.js'
import { SUCCESS_CHOICE_VALUES } from '../constants/choices.js'
import { QUERY_SEARCH, LOOKUP_SEP } from '../constants/api.js'
import { FIELD_TYPES } from '../constants/fieldTypes.js'

function formatBoolCell(value) {
  if (value === true) return TEXT_YES
  if (value === false) return TEXT_NO
  if (value === null || value === undefined) return ''
  return String(value)
}

export function formatTableCell(value) {
  if (Array.isArray(value)) return value.join(LIST_JOINER)
  if (typeof value === 'object' && value !== null) {
    return Object.keys(value)
      .map((key) => key + KV_JOINER + value[key])
      .join(LIST_JOINER)
  }
  return formatBoolCell(value)
}

export function isTopResultValue(value) {
  return typeof value === 'string' && SUCCESS_CHOICE_VALUES.includes(value)
}

export function filterQueryKey(f) {
  const prop = f.prop
  return f.type === FIELD_TYPES.TEXT && f.lookup ? prop + LOOKUP_SEP + f.lookup : prop
}

export function buildFieldLabels(defs) {
  const labels = { [QUERY_SEARCH]: TEXT_SEARCH_ALL }
  for (const f of defs || []) {
    const prop = f.prop
    if (prop && f.label) {
      labels[prop] = f.label
      const queryKey = filterQueryKey(f)
      if (queryKey !== prop) labels[queryKey] = f.label
    }
  }
  return labels
}
