import { ENDPOINTS, TABLE_KEYS } from './endpoints.js'
import { PERSON_SEARCH_ORDERING } from './api.js'
import {
  TEXT_RESULTS_GROUP,
  TEXT_DICTS_GROUP,
  TEXT_TABLE_FALLBACK,
  TEXT_TABLE_PUBLICATIONS,
  TEXT_TABLE_CONFERENCES,
  TEXT_TABLE_CONTESTS,
  TEXT_TABLE_ACTS,
  TEXT_TABLE_EXHIBITIONS,
  TEXT_TABLE_GIFTED,
  TEXT_TABLE_CIRCLE_REPORTS,
  TEXT_TABLE_SCIENCE_CIRCLES,
  TEXT_TABLE_PROBLEM_GROUPS,
  TEXT_TABLE_FOUNDERS,
  TEXT_TABLE_RESEARCH_WORKS
} from './texts.js'

export const REPORT_KIND_SUMMARY = 'summary'
export const REPORT_KIND_STUDENT = 'by-student'
export const REPORT_KIND_PPS = 'by-pps'
export const REPORT_KIND_DEPARTMENT = 'by-department'
export const REPORT_KIND_FACULTY = 'by-faculty'
export const REPORT_KIND_CIRCLES = 'by-circles'
export const REPORT_KIND_CATEGORY = 'by-category'
export const REPORT_KIND_STATUS = 'by-status'
export const REPORT_KIND_FOUNDER = 'by-founder'
export const REPORT_KIND_DYNAMICS = 'dynamics'

export const TABLE_GROUP_RESULTS = 'results'
export const TABLE_GROUP_DICTS = 'dicts'
export const MENU_GROUP_REPORTS = 'reports'

export const TABLE_STUDENT_FIO_PROP = 'student_fio'
export const TABLE_MEMBERS_COUNT_PROP = 'members_count'
export const TABLE_COURSE_PROP = 'get_course'

const TABLE_GROUP_TITLES = Object.freeze({
  [TABLE_GROUP_RESULTS]: TEXT_RESULTS_GROUP,
  [TABLE_GROUP_DICTS]: TEXT_DICTS_GROUP
})

const TABLES = [
  { key: TABLE_KEYS.RESEARCH_WORKS, title: TEXT_TABLE_RESEARCH_WORKS, endpoint: 'nir-' + TABLE_KEYS.RESEARCH_WORKS, group: TABLE_GROUP_RESULTS },
  { key: TABLE_KEYS.PUBLICATIONS, title: TEXT_TABLE_PUBLICATIONS, endpoint: 'nir-' + TABLE_KEYS.PUBLICATIONS, group: TABLE_GROUP_RESULTS },
  { key: TABLE_KEYS.CONFERENCE_PARTS, title: TEXT_TABLE_CONFERENCES, endpoint: 'nir-' + TABLE_KEYS.CONFERENCE_PARTS, group: TABLE_GROUP_RESULTS },
  { key: TABLE_KEYS.CONTEST_PARTS, title: TEXT_TABLE_CONTESTS, endpoint: 'nir-' + TABLE_KEYS.CONTEST_PARTS, group: TABLE_GROUP_RESULTS },
  { key: TABLE_KEYS.IMPL_ACTS, title: TEXT_TABLE_ACTS, endpoint: 'nir-' + TABLE_KEYS.IMPL_ACTS, group: TABLE_GROUP_RESULTS },
  { key: TABLE_KEYS.EXHIBITIONS, title: TEXT_TABLE_EXHIBITIONS, endpoint: 'nir-' + TABLE_KEYS.EXHIBITIONS, group: TABLE_GROUP_RESULTS },
  { key: TABLE_KEYS.STATUSES, title: TEXT_TABLE_GIFTED, endpoint: 'nir-' + TABLE_KEYS.STATUSES, group: TABLE_GROUP_RESULTS },
  { key: TABLE_KEYS.CIRCLE_REPORTS, title: TEXT_TABLE_CIRCLE_REPORTS, endpoint: 'nir-' + TABLE_KEYS.CIRCLE_REPORTS, group: TABLE_GROUP_RESULTS },
  { key: TABLE_KEYS.SCIENCE_CIRCLES, title: TEXT_TABLE_SCIENCE_CIRCLES, endpoint: 'nir-' + TABLE_KEYS.SCIENCE_CIRCLES, group: TABLE_GROUP_DICTS },
  { key: TABLE_KEYS.PROBLEM_GROUPS, title: TEXT_TABLE_PROBLEM_GROUPS, endpoint: 'nir-' + TABLE_KEYS.PROBLEM_GROUPS, group: TABLE_GROUP_DICTS },
  { key: TABLE_KEYS.CONFERENCE_INFOS, title: 'Конференции (справочник)', endpoint: 'nir-' + TABLE_KEYS.CONFERENCE_INFOS, group: TABLE_GROUP_DICTS },
  { key: TABLE_KEYS.CONTEST_INFOS, title: 'Конкурсы (справочник)', endpoint: 'nir-' + TABLE_KEYS.CONTEST_INFOS, group: TABLE_GROUP_DICTS },
  { key: TABLE_KEYS.FOUNDERS, title: TEXT_TABLE_FOUNDERS, endpoint: 'nir-' + TABLE_KEYS.FOUNDERS, group: TABLE_GROUP_DICTS },
  { key: TABLE_KEYS.IMPLEMENTATION_ORGANIZATIONS, title: 'Организации, внедрившие разработку', endpoint: 'nir-' + TABLE_KEYS.IMPLEMENTATION_ORGANIZATIONS, group: TABLE_GROUP_DICTS }
]

const RESULT_TABLES = TABLES.filter((t) => t.group === TABLE_GROUP_RESULTS)
const DICT_TABLES = TABLES.filter((t) => t.group === TABLE_GROUP_DICTS)
export const TABLE_SECTIONS = [
  { key: TABLE_GROUP_RESULTS, title: TEXT_RESULTS_GROUP, tables: RESULT_TABLES },
  { key: TABLE_GROUP_DICTS, title: TEXT_DICTS_GROUP, tables: DICT_TABLES }
]

const TABLE_MAP = Object.fromEntries(TABLES.map((t) => [t.key, t]))

export const REPORT_KINDS = [
  { value: REPORT_KIND_SUMMARY, label: 'Общий сводный отчёт' },
  { value: REPORT_KIND_DYNAMICS, label: 'Динамика по годам' },
  { value: REPORT_KIND_STUDENT, label: 'По обучающемуся' },
  { value: REPORT_KIND_CATEGORY, label: 'По категориям обучающихся' },
  { value: REPORT_KIND_STATUS, label: 'По одарённой молодёжи' },
  { value: REPORT_KIND_PPS, label: 'По ППС' },
  { value: REPORT_KIND_DEPARTMENT, label: 'По кафедре' },
  { value: REPORT_KIND_FACULTY, label: 'По факультету' },
  { value: REPORT_KIND_CIRCLES, label: 'По научным сообществам (кружкам) и проблемным группам (секциям)' },
  { value: REPORT_KIND_FOUNDER, label: 'По учредителям' }
]

export function getTable(key) {
  return TABLE_MAP[key] || null
}

export function getTableTitle(key) {
  const t = getTable(key)
  return t ? t.title : TEXT_TABLE_FALLBACK
}

export function getTableGroupTitle(key) {
  const t = getTable(key)
  return TABLE_GROUP_TITLES[t?.group] || TEXT_RESULTS_GROUP
}

export function getEndpoint(key) {
  const t = getTable(key)
  return t ? t.endpoint : key
}

const SERVER_SEARCH_ENDPOINTS = Object.freeze([
  ENDPOINTS.CADET,
  ENDPOINTS.STUDENT,
  ENDPOINTS.FPK_STUDENT,
  ENDPOINTS.EMPLOYEE,
  getEndpoint(ENDPOINTS.PROBLEM_GROUPS),
  getEndpoint(ENDPOINTS.CONFERENCE_PARTS)
])

const SERVER_SEARCH_ORDERINGS = Object.freeze({
  [ENDPOINTS.CADET]: PERSON_SEARCH_ORDERING,
  [ENDPOINTS.STUDENT]: PERSON_SEARCH_ORDERING,
  [ENDPOINTS.FPK_STUDENT]: PERSON_SEARCH_ORDERING,
  [ENDPOINTS.EMPLOYEE]: PERSON_SEARCH_ORDERING
})

export function isServerSearchEndpoint(endpoint) {
  return SERVER_SEARCH_ENDPOINTS.includes(getEndpoint(endpoint))
}

export function getServerSearchOrdering(endpoint) {
  return SERVER_SEARCH_ORDERINGS[getEndpoint(endpoint)] || null
}

export function hasReportKind(kind) {
  return REPORT_KINDS.some((r) => r.value === kind)
}

export function getReportLabel(kind) {
  const found = REPORT_KINDS.find((r) => r.value === kind)
  return found ? found.label : kind
}
