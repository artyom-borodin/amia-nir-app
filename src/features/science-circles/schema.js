import { ID_COLUMN, LOOKUP_ICONTAINS } from '../_shared.js'
import { FIELD_TYPES } from '../../constants/fieldTypes.js'
import {
  requiredBlur,
  TRIGGER_BLUR,
  YEAR_OR_ACADEMIC_YEAR_RE,
  FORMAT_YEAR_OR_ACADEMIC_YEAR
} from '../../constants/validation.js'
import { TEXT_CIRCLE_PLACEHOLDER, TEXT_YEAR_OR_STUDY_YEAR_PLACEHOLDER, TEXT_MSG_YEAR_REQUIRED, requiredTitleMsg } from '../../constants/texts.js'
import { LABEL_TITLE } from '../../constants/labels.js'
import { REPORT_COLUMN_LABELS } from '../../constants/reports.js'
export const FIELDS = [
  { prop: 'name', label: LABEL_TITLE, type: FIELD_TYPES.TEXT, required: true, placeholder: TEXT_CIRCLE_PLACEHOLDER },
  { prop: 'year', label: REPORT_COLUMN_LABELS.year, type: FIELD_TYPES.TEXT, required: true, placeholder: TEXT_YEAR_OR_STUDY_YEAR_PLACEHOLDER }
]
export const COLUMNS = [
  ID_COLUMN,
  { prop: 'name', label: LABEL_TITLE },
  { prop: 'year', label: REPORT_COLUMN_LABELS.year }
]
export const RULES = {
  name: [requiredBlur(requiredTitleMsg('научного сообщества'))],
  year: [
    requiredBlur(TEXT_MSG_YEAR_REQUIRED),
    { pattern: YEAR_OR_ACADEMIC_YEAR_RE, message: FORMAT_YEAR_OR_ACADEMIC_YEAR, trigger: TRIGGER_BLUR }
  ]
}
export const FILTERS = [
  { prop: 'name', label: LABEL_TITLE, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
  { prop: 'year', label: REPORT_COLUMN_LABELS.year, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS }
]
export function emptyForm() {
  return { name: '', year: '' }
}
