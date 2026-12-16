import { ID_COLUMN, integerValidator, YEAR_MIN, YEAR_MAX, NON_NEGATIVE_MIN } from '../_shared.js'
import { FIELD_TYPES } from '../../constants/fieldTypes.js'
import { ENDPOINTS } from '../../constants/endpoints.js'
import { LABEL_CIRCLE } from '../../constants/labels.js'
import { REPORT_COLUMN_LABELS } from '../../constants/reports.js'
import { TEXT_YEAR_CALENDAR, TEXT_MSG_CIRCLE_REQUIRED, TEXT_MSG_CALENDAR_YEAR_REQUIRED, TEXT_MSG_REPORTS_COUNT_REQUIRED } from '../../constants/texts.js'
import { requiredBlur, requiredChange, TRIGGER_BLUR } from '../../constants/validation.js'

export const FIELDS = [
  { prop: 'year', label: TEXT_YEAR_CALENDAR, type: FIELD_TYPES.NUMBER, required: true, min: YEAR_MIN, max: YEAR_MAX },
  { prop: 'circle', label: LABEL_CIRCLE, type: FIELD_TYPES.REF, required: true, ref: ENDPOINTS.SCIENCE_CIRCLES },
  { prop: 'reports_count', label: REPORT_COLUMN_LABELS.reports_count, type: FIELD_TYPES.NUMBER, required: true, min: NON_NEGATIVE_MIN }
]
export const COLUMNS = [
  ID_COLUMN,
  { prop: 'year', label: TEXT_YEAR_CALENDAR },
  { prop: 'circle_name', label: LABEL_CIRCLE },
  { prop: 'reports_count', label: REPORT_COLUMN_LABELS.reports_count }
]
export const FILTERS = [
  { prop: 'year', label: TEXT_YEAR_CALENDAR, type: FIELD_TYPES.TEXT },
  { prop: 'circle', label: LABEL_CIRCLE, type: FIELD_TYPES.REF, ref: ENDPOINTS.SCIENCE_CIRCLES }
]
export const RULES = {
  year: [
    requiredBlur(TEXT_MSG_CALENDAR_YEAR_REQUIRED),
    { validator: integerValidator, min: YEAR_MIN, max: YEAR_MAX, trigger: TRIGGER_BLUR }
  ],
  circle: [requiredChange(TEXT_MSG_CIRCLE_REQUIRED)],
  reports_count: [
    requiredBlur(TEXT_MSG_REPORTS_COUNT_REQUIRED),
    { validator: integerValidator, min: NON_NEGATIVE_MIN, trigger: TRIGGER_BLUR }
  ]
}
export function emptyForm() {
  return { year: '', circle: null, reports_count: '' }
}
