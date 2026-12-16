import { EXHIBITION_RESULT } from '../../constants/choices.js'
import { ID_COLUMN, LEARNER_FIELDS, LEARNER_FILTERS, PARTICIPANT_FIELDS, PARTICIPANT_FILTERS, emptyLearner, LOOKUP_ICONTAINS, dateRangeFilters } from '../_shared.js'
import { FIELD_TYPES } from '../../constants/fieldTypes.js'
import { ENDPOINTS } from '../../constants/endpoints.js'
import { LABEL_DEPARTMENT, LABEL_WORK_TITLE, LABEL_COURSE, LABEL_LEARNER } from '../../constants/labels.js'
import { REPORT_COLUMN_LABELS } from '../../constants/reports.js'
import { TEXT_MSG_COURSE_REQUIRED, TEXT_MSG_DEPARTMENT_REQUIRED, TEXT_MSG_WORK_TITLE_REQUIRED, TEXT_MSG_DATE_REQUIRED, TEXT_MSG_RESULT_REQUIRED, requiredTitleMsg } from '../../constants/texts.js'
import { TABLE_STUDENT_FIO_PROP, TABLE_COURSE_PROP } from '../../constants/tables.js'
import { requiredBlur, requiredChange } from '../../constants/validation.js'
export const FIELDS = [
  { prop: 'title', label: REPORT_COLUMN_LABELS.exhibition_title, type: FIELD_TYPES.TEXT, required: true },
  { prop: 'date', label: REPORT_COLUMN_LABELS.date, type: FIELD_TYPES.DATE, required: true },
  { prop: 'department', label: LABEL_DEPARTMENT, type: FIELD_TYPES.REF, required: true, ref: ENDPOINTS.SUBDIVISION },
  ...LEARNER_FIELDS,
  PARTICIPANT_FIELDS.course,
  { prop: 'work_title', label: LABEL_WORK_TITLE, type: FIELD_TYPES.TEXT, required: true },
  { prop: 'result', label: REPORT_COLUMN_LABELS.result, type: FIELD_TYPES.SELECT, required: true, options: EXHIBITION_RESULT }
]
export const COLUMNS = [
  ID_COLUMN,
  { prop: 'title', label: REPORT_COLUMN_LABELS.exhibition_title },
  { prop: 'date', label: REPORT_COLUMN_LABELS.date },
  { prop: 'department_name', label: LABEL_DEPARTMENT },
  { prop: TABLE_STUDENT_FIO_PROP, label: LABEL_LEARNER },
  { prop: TABLE_COURSE_PROP, label: LABEL_COURSE },
  { prop: 'work_title', label: LABEL_WORK_TITLE },
  { prop: 'get_result', label: REPORT_COLUMN_LABELS.result }
]
export const FILTERS = [
  { prop: 'title', label: REPORT_COLUMN_LABELS.exhibition_title, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
  ...dateRangeFilters('date', REPORT_COLUMN_LABELS.date),
  { prop: 'department', label: LABEL_DEPARTMENT, type: FIELD_TYPES.REF, ref: ENDPOINTS.SUBDIVISION },
  ...LEARNER_FILTERS,
  PARTICIPANT_FILTERS.course,
  { prop: 'work_title', label: LABEL_WORK_TITLE, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
  { prop: 'result', label: REPORT_COLUMN_LABELS.result, type: FIELD_TYPES.SELECT, options: EXHIBITION_RESULT }
]
export const RULES = {
  title: [requiredBlur(requiredTitleMsg('выставки'))],
  date: [requiredChange(TEXT_MSG_DATE_REQUIRED)],
  department: [requiredChange(TEXT_MSG_DEPARTMENT_REQUIRED)],
  course: [requiredChange(TEXT_MSG_COURSE_REQUIRED)],
  work_title: [requiredBlur(TEXT_MSG_WORK_TITLE_REQUIRED)],
  result: [requiredChange(TEXT_MSG_RESULT_REQUIRED)]
}
export function emptyForm() {
  return { title: '', date: '', department: null, ...emptyLearner(), course: '', work_title: '', result: '' }
}
