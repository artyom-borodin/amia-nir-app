import {
  COURSE,
  UNKNOWN_LABEL_PREFIX,
  LEARNER_KIND_CADET,
  LEARNER_KIND_STUDENT,
  LEARNER_KIND_FPK
} from '../constants/choices.js'
import { TEXT_LEARNER_REQUIRED, TEXT_FULL_NAME_LABEL, TEXT_CITY, TEXT_START_DATE, TEXT_END_DATE, TEXT_MSG_DATE_RANGE, TEXT_FOUNDER, TEXT_ADD_FOUNDER, TEXT_MSG_INTEGER, TEXT_ORG_PLACEHOLDER, TEXT_MSG_START_DATE_REQUIRED, TEXT_MSG_END_DATE_REQUIRED, TEXT_MSG_FOUNDER_REQUIRED, TEXT_MSG_CITY_REQUIRED, TEXT_SEARCH_ALL, TEXT_MSG_PERFORMER_LEARNER_REQUIRED, TEXT_MSG_PERFORMER_DATES_REQUIRED, TEXT_MSG_PERFORMER_DUPLICATE, requiredTitleMsg } from '../constants/texts.js'
import { requiredBlur, requiredChange } from '../constants/validation.js'
import { LABEL_START_DATE_FROM, LABEL_END_DATE_TO, LABEL_CADET, LABEL_STUDENT, LABEL_FPK_STUDENT, LABEL_CADETS, LABEL_STUDENTS, LABEL_FPK_STUDENTS, LABEL_SUPERVISOR, LABEL_COURSE, LABEL_PROBLEM_GROUP, LABEL_TITLE } from '../constants/labels.js'
import { TABLE_ID_PROP } from '../constants/ui.js'
import { LOOKUP_SEP, QUERY_SEARCH, isEmptyValue } from '../constants/api.js'
import { FIELD_TYPES, FIELD_TYPE_TEXT, FIELD_TYPE_REF, FIELD_TYPE_SELECT, FIELD_TYPE_DATE } from '../constants/fieldTypes.js'
import { crudCreatePath } from '../constants/routes.js'
import { ENDPOINTS } from '../constants/endpoints.js'
import { filterQueryKey } from '../utils/format.js'

export const ID_COLUMN = { prop: TABLE_ID_PROP, label: 'Код' }

export const LOOKUP_ICONTAINS = 'icontains'
const LOOKUP_GTE = 'gte'
const LOOKUP_LTE = 'lte'

export const YEAR_MIN = 1900
export const YEAR_MAX = 2100
export const NON_NEGATIVE_MIN = 0

export const MONTH_RE = /^\d{4}-\d{2}$/
export const DATE_RE = /^\d{4}-\d{2}-\d{2}$/
export const MONTH_AS_DATE_RE = /^\d{4}-\d{2}-01$/
export const DAY_SUFFIX = '-01'

export const LEARNER_DEFS = [
  { prop: LEARNER_KIND_CADET, label: LABEL_CADET, listProp: 'cadets', listLabel: LABEL_CADETS, ref: ENDPOINTS.CADET },
  { prop: LEARNER_KIND_STUDENT, label: LABEL_STUDENT, listProp: 'students', listLabel: LABEL_STUDENTS, ref: ENDPOINTS.STUDENT },
  { prop: LEARNER_KIND_FPK, label: LABEL_FPK_STUDENT, listProp: 'fpk_students', listLabel: LABEL_FPK_STUDENTS, ref: ENDPOINTS.FPK_STUDENT }
]
const LEARNER_KEYS = LEARNER_DEFS.map((d) => d.prop)
export const LEARNER_FIELDS = LEARNER_DEFS.map(({ prop, label, ref }) => ({ prop, label, ref, type: FIELD_TYPE_REF, required: false }))
export const LEARNER_FILTERS = LEARNER_DEFS.map(({ prop, label, ref }) => ({ prop, label, ref, type: FIELD_TYPE_REF }))
export function emptyLearner() {
  return { cadet: null, student: null, fpk_student: null }
}
function pickLearnerKey(form) {
  const picked = LEARNER_KEYS.filter((k) => !isEmptyValue(form?.[k]))
  return picked.length === 1 ? picked[0] : ''
}
function learnerKeyOf(form) {
  const key = pickLearnerKey(form)
  return key ? key + ':' + form[key] : ''
}
export function applyLearnerExclusive(target, prop, value, emptyVal = null) {
  if (!target) return
  const nextVal = isEmptyValue(value) ? emptyVal : value
  target[prop] = nextVal
  if (LEARNER_KEYS.includes(prop) && !isEmptyValue(nextVal)) {
    for (const k of LEARNER_KEYS) {
      if (k !== prop && k in target && !isEmptyValue(target[k])) {
        target[k] = emptyVal
      }
    }
  }
}
export function getLearnerQuery(form) {
  const key = pickLearnerKey(form)
  return key ? { [key]: form[key] } : null
}
export function validateLearner(form) {
  if (pickLearnerKey(form)) return ''
  return TEXT_LEARNER_REQUIRED
}
export function emptyLearnerPeriod() {
  return {
    ...emptyLearner(),
    participation_start_date: '',
    participation_end_date: ''
  }
}
export function validateLearnerPeriods(form) {
  const list = Array.isArray(form?.performers) ? form.performers : []
  const seen = new Set()
  for (const item of list) {
    if (!pickLearnerKey(item)) {
      return TEXT_MSG_PERFORMER_LEARNER_REQUIRED
    }
    const start = item?.participation_start_date
    const end = item?.participation_end_date
    if (isEmptyValue(start) || isEmptyValue(end)) {
      return TEXT_MSG_PERFORMER_DATES_REQUIRED
    }
    if (end < start) {
      return TEXT_MSG_DATE_RANGE
    }
    const key = learnerKeyOf(item)
    if (seen.has(key)) {
      return TEXT_MSG_PERFORMER_DUPLICATE
    }
    seen.add(key)
  }
  return ''
}
const GROUP_MEMBER_DEFS = LEARNER_DEFS.map(({ listProp: prop, listLabel: label, ref }) => ({ prop, label, ref }))
const GROUP_MEMBER_KEYS = GROUP_MEMBER_DEFS.map((d) => d.prop)
export const GROUP_MEMBER_FIELDS = GROUP_MEMBER_DEFS.map((d) => ({ ...d, type: FIELD_TYPE_REF, multiple: true, required: false }))
export const GROUP_MEMBER_FILTERS = GROUP_MEMBER_DEFS.map((d) => ({ ...d, type: FIELD_TYPE_REF }))
export function emptyGroupMembers() {
  return { cadets: [], students: [], fpk_students: [] }
}
function getGroupMemberQuery(form) {
  const key = pickLearnerKey(form)
  if (!key) return null
  const groupKey = GROUP_MEMBER_KEYS[LEARNER_KEYS.indexOf(key)]
  return { [groupKey]: form[key] }
}
export function validateEventDates(form) {
  const start = form?.start_date
  const end = form?.end_date
  if (!isEmptyValue(start) && !isEmptyValue(end) && end < start) {
    return TEXT_MSG_DATE_RANGE
  }
  return ''
}
export const PARTICIPANT_FIELDS = {
  supervisor: { prop: 'supervisor', label: LABEL_SUPERVISOR, type: FIELD_TYPE_REF, required: true, ref: ENDPOINTS.EMPLOYEE },
  course: { prop: 'course', label: LABEL_COURSE, type: FIELD_TYPE_SELECT, required: true, options: COURSE },
  problem_group: { prop: 'problem_group', label: LABEL_PROBLEM_GROUP, type: FIELD_TYPE_REF, required: false, ref: ENDPOINTS.PROBLEM_GROUPS, queryFn: getGroupMemberQuery }
}

export const PARTICIPANT_FILTERS = Object.fromEntries(
  Object.entries(PARTICIPANT_FIELDS).map(([key, field]) => {
    const { required, ...rest } = field
    return [key, rest]
  })
)

export function courseField({ required }) {
  return { ...PARTICIPANT_FIELDS.course, required }
}
const EVENT_INFO_FIELDS = [
  { prop: 'title', label: LABEL_TITLE, type: FIELD_TYPE_TEXT, required: true, placeholder: TEXT_FULL_NAME_LABEL },
  { prop: 'start_date', label: TEXT_START_DATE, type: FIELD_TYPE_DATE, required: true },
  { prop: 'end_date', label: TEXT_END_DATE, type: FIELD_TYPE_DATE, required: true },
  { prop: 'founder', label: TEXT_FOUNDER, type: FIELD_TYPE_REF, required: true, ...makeAddRef(ENDPOINTS.FOUNDERS, TEXT_ADD_FOUNDER) },
  { prop: 'city', label: TEXT_CITY, type: FIELD_TYPE_TEXT, required: true, placeholder: TEXT_CITY }
]

export function makeAddRef(endpoint, addLabel) {
  return { ref: endpoint, addRoute: crudCreatePath(endpoint), addLabel }
}

function withLabels(fields, labels) {
  return fields.map((f) => (labels[f.prop] ? { ...f, label: labels[f.prop] } : f))
}

export function unknownLabel(id) {
  return UNKNOWN_LABEL_PREFIX + id
}
export function getRowLabel(row) {
  return row?.fio || row?.title || row?.name || unknownLabel(row?.id)
}
export function fillForm(empty, row) {
  const next = { ...empty }
  if (!row) {
    return next
  }
  for (const k of Object.keys(next)) {
    if (row[k] !== undefined) {
      next[k] = row[k]
    }
  }
  return next
}
export function integerValidator(rule, value, callback) {
  if (isEmptyValue(value)) {
    callback()
    return
  }
  const n = Number(value)
  const min = rule && rule.min !== undefined && rule.min !== null ? rule.min : NON_NEGATIVE_MIN
  const max = rule && rule.max !== undefined && rule.max !== null ? rule.max : null
  if (!Number.isInteger(n) || n < min || (max !== null && n > max)) {
    callback(new Error(TEXT_MSG_INTEGER + min + (max !== null ? ' до ' + max : '')))
    return
  }
  callback()
}
export function isRequired(f) {
  return Boolean(f && f.required)
}
export function isFieldDisabled(f, form) {
  return Boolean(f && typeof f.disabledWhen === 'function' && f.disabledWhen(form))
}
export function emptyFieldValue(f) {
  if (!f) return ''
  if (f.type === FIELD_TYPES.BOOL) return false
  if (f.type === FIELD_TYPES.REF) return f.multiple ? [] : null
  if (f.type === FIELD_TYPES.LEARNER_PERIODS) return []
  return ''
}
function normalizeMonth(value) {
  if (isEmptyValue(value)) {
    return value
  }
  const s = String(value)
  if (MONTH_RE.test(s)) {
    return s + DAY_SUFFIX
  }
  return value
}
export function normalizeMonths(form, fields) {
  const next = { ...(form || {}) }
  for (const f of fields || []) {
    if (f && (f.type === FIELD_TYPES.MONTH || f.type === FIELD_TYPES.DATE_MONTH) && next[f.prop] !== undefined) {
      next[f.prop] = normalizeMonth(next[f.prop])
    }
  }
  return next
}
export function emptyFilters(filterDefs) {
  const next = { [QUERY_SEARCH]: '' }
  for (const f of filterDefs || []) {
    next[f.prop] = ''
  }
  return next
}
export function dateRangeFilters(prop, labelBase, extra = {}) {
  return [
    { prop: prop + LOOKUP_SEP + LOOKUP_GTE, label: labelBase + ' с', type: FIELD_TYPE_DATE, ...extra },
    { prop: prop + LOOKUP_SEP + LOOKUP_LTE, label: labelBase + ' по', type: FIELD_TYPE_DATE, ...extra }
  ]
}
export function eventDateRangeFilters(prefix) {
  return [
    { prop: prefix + LOOKUP_SEP + 'start_date' + LOOKUP_SEP + LOOKUP_GTE, label: LABEL_START_DATE_FROM, type: FIELD_TYPE_DATE },
    { prop: prefix + LOOKUP_SEP + 'end_date' + LOOKUP_SEP + LOOKUP_LTE, label: LABEL_END_DATE_TO, type: FIELD_TYPE_DATE }
  ]
}

export function buildFilterQuery(filters, filterDefs) {
  const q = {}
  const src = filters || {}
  if (src[QUERY_SEARCH]) {
    q[QUERY_SEARCH] = src[QUERY_SEARCH]
  }
  for (const f of filterDefs || []) {
    const v = src[f.prop]
    if (!isEmptyValue(v)) {
      q[filterQueryKey(f)] = v
    }
  }
  return q
}

export function buildActiveFilterItems(filters, filterDefs, cardSource) {
  const items = []
  const src = filters || {}
  if (!isEmptyValue(src[QUERY_SEARCH])) {
    items.push({
      key: QUERY_SEARCH,
      label: TEXT_SEARCH_ALL,
      valueText: String(src[QUERY_SEARCH]),
      card: null,
      cardPending: false,
      interactive: false
    })
  }
  for (const f of filterDefs || []) {
    const prop = f.prop
    if (!prop) continue
    const v = src[prop]
    if (isEmptyValue(v)) continue
    let valueText = String(v)
    let card = null
    let cardPending = false
    if (f.type === FIELD_TYPES.SELECT && Array.isArray(f.options)) {
      const found = f.options.find((o) => String(o.value) === String(v))
      if (found) valueText = found.label
    } else if (f.type === FIELD_TYPES.REF && f.ref) {
      const resolvedCard = cardSource?.peekCard(f.ref, v)
      if (resolvedCard) {
        valueText = resolvedCard.title || String(v)
        if (resolvedCard.rich) card = resolvedCard
      } else {
        cardPending = !!cardSource?.isCardPending(f.ref, v)
      }
    }
    items.push({
      key: prop,
      label: f.label || prop,
      valueText,
      card,
      cardPending,
      interactive: Boolean(card) || cardPending
    })
  }
  return items
}

export function makeNameSchema({ label, entityWord }) {
  const fields = [
    { prop: 'name', label, type: FIELD_TYPES.TEXT, required: true, placeholder: TEXT_ORG_PLACEHOLDER }
  ]
  return {
    fields,
    columns: [ID_COLUMN, { prop: 'name', label }],
    rules: { name: [requiredBlur(requiredTitleMsg(entityWord))] },
    filters: [{ prop: 'name', label, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS }],
    emptyForm: () => ({ name: '' })
  }
}

export function makeEventSchema({ titleLabel, levelLabel, levelOptions, entityWord, levelPrompt }) {
  const fields = [
    ...withLabels(EVENT_INFO_FIELDS, { title: titleLabel }),
    { prop: 'level', label: levelLabel, type: FIELD_TYPES.SELECT, required: true, options: levelOptions }
  ]
  return {
    fields,
    columns: [
      ID_COLUMN,
      { prop: 'title', label: titleLabel },
      { prop: 'start_date', label: TEXT_START_DATE },
      { prop: 'end_date', label: TEXT_END_DATE },
      { prop: 'founder_name', label: TEXT_FOUNDER },
      { prop: 'city', label: TEXT_CITY },
      { prop: 'get_level', label: levelLabel }
    ],
    rules: {
      title: [requiredBlur(requiredTitleMsg(entityWord))],
      start_date: [requiredChange(TEXT_MSG_START_DATE_REQUIRED)],
      end_date: [requiredChange(TEXT_MSG_END_DATE_REQUIRED)],
      founder: [requiredChange(TEXT_MSG_FOUNDER_REQUIRED)],
      city: [requiredBlur(TEXT_MSG_CITY_REQUIRED)],
      level: [requiredChange(levelPrompt)]
    },
    filters: [
      { prop: 'title', label: titleLabel, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
      { prop: 'start_date__gte', label: LABEL_START_DATE_FROM, type: FIELD_TYPES.DATE },
      { prop: 'end_date__lte', label: LABEL_END_DATE_TO, type: FIELD_TYPES.DATE },
      { prop: 'founder', label: TEXT_FOUNDER, type: FIELD_TYPES.REF, ref: ENDPOINTS.FOUNDERS },
      { prop: 'city', label: TEXT_CITY, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
      { prop: 'level', label: levelLabel, type: FIELD_TYPES.SELECT, options: levelOptions }
    ],
    emptyForm: () => ({ title: '', start_date: '', end_date: '', founder: null, city: '', level: '' })
  }
}
