import dayjs from 'dayjs'
import { DATE_VALUE_FORMAT } from './formats.js'
import {
  TEXT_CALENDAR_YEAR_LABEL,
  TEXT_QUARTER_LABEL,
  TEXT_MONTH,
  TEXT_STUDY_YEAR_LABEL,
  TEXT_FIVE_YEAR_LABEL,
  TEXT_RANGE_PERIOD_LABEL
} from './texts.js'
export const PERIOD_KIND_YEAR = 'year'
export const PERIOD_KIND_QUARTER = 'quarter'
export const PERIOD_KIND_MONTH = 'month'
export const PERIOD_KIND_FIVE_YEAR = 'five_year'
export const PERIOD_KIND_RANGE = 'range'
export const PERIOD_KIND_STUDY_YEAR = 'study_year'

export const PERIOD_TYPES = [
  { value: PERIOD_KIND_YEAR, label: TEXT_CALENDAR_YEAR_LABEL },
  { value: PERIOD_KIND_QUARTER, label: TEXT_QUARTER_LABEL },
  { value: PERIOD_KIND_MONTH, label: TEXT_MONTH },
  { value: PERIOD_KIND_FIVE_YEAR, label: TEXT_FIVE_YEAR_LABEL },
  { value: PERIOD_KIND_RANGE, label: TEXT_RANGE_PERIOD_LABEL },
  { value: PERIOD_KIND_STUDY_YEAR, label: TEXT_STUDY_YEAR_LABEL }
]

const FIVE_YEAR_SPAN = 4
const STUDY_YEAR_START_MONTH = 8
const STUDY_YEAR_END_MONTH = 7
const MONTHS_PER_QUARTER = 3
const QUARTER_MIN = 1
const QUARTER_MAX = 4
const MONTH_MIN = 1
export const MONTH_MAX = 12
export const QUARTERS = [QUARTER_MIN, 2, 3, QUARTER_MAX]
const DEFAULT_QUARTER = '1'
const DEFAULT_MONTH = '1'

export function formatFiveYearRange(startYear) {
  const s = parseInt(startYear, 10)
  if (!s) return ''
  return s + '-' + (s + FIVE_YEAR_SPAN)
}

export function defaultPeriod() {
  const nowYear = String(new Date().getFullYear())
  return {
    kind: PERIOD_KIND_YEAR,
    year: nowYear,
    quarter: DEFAULT_QUARTER,
    month: DEFAULT_MONTH,
    startYear: String(new Date().getFullYear() - FIVE_YEAR_SPAN),
    dateFrom: '',
    dateTo: '',
    studyYear: ''
  }
}

function studyYearToRange(studyYear) {
  if (!studyYear || typeof studyYear !== 'string') return {}
  const parts = studyYear.split('/')
  if (parts.length !== 2) return {}
  const first = parseInt(parts[0], 10)
  const second = parseInt(parts[1], 10)
  if (!first || !second) return {}
  return {
    date_from: dayjs().year(first).month(STUDY_YEAR_START_MONTH).startOf('month').format(DATE_VALUE_FORMAT),
    date_to: dayjs().year(second).month(STUDY_YEAR_END_MONTH).endOf('month').format(DATE_VALUE_FORMAT)
  }
}

function fiveYearToRange(startYear) {
  const year = parseInt(startYear, 10)
  if (!year) return {}
  return {
    date_from: dayjs().year(year).startOf('year').format(DATE_VALUE_FORMAT),
    date_to: dayjs().year(year + FIVE_YEAR_SPAN).endOf('year').format(DATE_VALUE_FORMAT)
  }
}

function quarterToRange(year, quarter) {
  const valYear = parseInt(year, 10)
  const valQuarter = parseInt(quarter, 10)
  if (!valYear || valQuarter < QUARTER_MIN || valQuarter > QUARTER_MAX) return {}
  const firstMonth = (valQuarter - 1) * MONTHS_PER_QUARTER + 1
  const lastMonth = firstMonth + 2
  return {
    date_from: dayjs().year(valYear).month(firstMonth - 1).startOf('month').format(DATE_VALUE_FORMAT),
    date_to: dayjs().year(valYear).month(lastMonth - 1).endOf('month').format(DATE_VALUE_FORMAT)
  }
}

function monthToRange(year, month) {
  const valYear = parseInt(year, 10)
  const valMonth = parseInt(month, 10)
  if (!valYear || valMonth < MONTH_MIN || valMonth > MONTH_MAX) return {}
  return {
    date_from: dayjs().year(valYear).month(valMonth - 1).startOf('month').format(DATE_VALUE_FORMAT),
    date_to: dayjs().year(valYear).month(valMonth - 1).endOf('month').format(DATE_VALUE_FORMAT)
  }
}

function yearToRange(year) {
  const valYear = parseInt(year, 10)
  if (!valYear) return {}
  return {
    date_from: dayjs().year(valYear).startOf('year').format(DATE_VALUE_FORMAT),
    date_to: dayjs().year(valYear).endOf('year').format(DATE_VALUE_FORMAT)
  }
}

export function buildPeriodParams(state) {
  if (!state?.kind) return {}
  if (state.kind === PERIOD_KIND_YEAR) return yearToRange(state.year)
  if (state.kind === PERIOD_KIND_QUARTER) return quarterToRange(state.year, state.quarter)
  if (state.kind === PERIOD_KIND_MONTH) return monthToRange(state.year, state.month)
  if (state.kind === PERIOD_KIND_FIVE_YEAR) return fiveYearToRange(state.startYear)
  if (state.kind === PERIOD_KIND_STUDY_YEAR) return studyYearToRange(state.studyYear)
  if (state.kind === PERIOD_KIND_RANGE) {
    const out = {}
    if (state.dateFrom) out.date_from = state.dateFrom
    if (state.dateTo) out.date_to = state.dateTo
    return out
  }
  return {}
}
