import { ACTIVITY_KIND, YES_NO_OPTIONS } from '../../constants/choices.js'
import { ENDPOINTS } from '../../constants/endpoints.js'
import { FIELD_TYPES } from '../../constants/fieldTypes.js'
import { LABEL_DEPARTMENT, LABEL_LEARNER, LABEL_ORGANIZATION, LABEL_COURSE } from '../../constants/labels.js'
import { REPORT_COLUMN_LABELS } from '../../constants/reports.js'
import { TABLE_STUDENT_FIO_PROP, TABLE_COURSE_PROP } from '../../constants/tables.js'
import { TEXT_ADD_ORGANIZATION, TEXT_MSG_ORGANIZATION_REQUIRED, TEXT_MSG_ACTIVITY_TYPE_REQUIRED, TEXT_MSG_ACT_DATE_REQUIRED } from '../../constants/texts.js'
import { requiredChange } from '../../constants/validation.js'
import { ID_COLUMN, LEARNER_FIELDS, LEARNER_FILTERS, PARTICIPANT_FILTERS, courseField, emptyLearner, LOOKUP_ICONTAINS, dateRangeFilters, makeAddRef } from '../_shared.js'
export const FIELDS = [
  ...LEARNER_FIELDS,
  courseField({ required: false }),
  { prop: 'activity_type', label: REPORT_COLUMN_LABELS.activity_type, type: FIELD_TYPES.SELECT, required: true, options: ACTIVITY_KIND },
  { prop: 'department', label: LABEL_DEPARTMENT, type: FIELD_TYPES.REF, required: false, ref: ENDPOINTS.SUBDIVISION },
  { prop: 'organization', label: LABEL_ORGANIZATION, type: FIELD_TYPES.REF, required: true, ...makeAddRef(ENDPOINTS.IMPLEMENTATION_ORGANIZATIONS, TEXT_ADD_ORGANIZATION) },
  { prop: 'act_date', label: REPORT_COLUMN_LABELS.act_date, type: FIELD_TYPES.DATE, required: true },
  { prop: 'act_number', label: REPORT_COLUMN_LABELS.act_number, type: FIELD_TYPES.TEXT, required: false },
  { prop: 'has_printed', label: REPORT_COLUMN_LABELS.has_printed, type: FIELD_TYPES.BOOL, required: false },
  { prop: 'has_department_report', label: REPORT_COLUMN_LABELS.has_department_report, type: FIELD_TYPES.BOOL, required: false }
]
export const COLUMNS = [
  ID_COLUMN,
  { prop: TABLE_STUDENT_FIO_PROP, label: LABEL_LEARNER },
  { prop: TABLE_COURSE_PROP, label: LABEL_COURSE },
  { prop: 'get_activity_type', label: REPORT_COLUMN_LABELS.activity_type },
  { prop: 'department_name', label: LABEL_DEPARTMENT },
  { prop: 'organization_name', label: LABEL_ORGANIZATION },
  { prop: 'act_date', label: REPORT_COLUMN_LABELS.act_date },
  { prop: 'act_number', label: REPORT_COLUMN_LABELS.act_number },
  { prop: 'has_printed', label: REPORT_COLUMN_LABELS.has_printed },
  { prop: 'has_department_report', label: REPORT_COLUMN_LABELS.has_department_report }
]
export const FILTERS = [
  ...LEARNER_FILTERS,
  PARTICIPANT_FILTERS.course,
  { prop: 'activity_type', label: REPORT_COLUMN_LABELS.activity_type, type: FIELD_TYPES.SELECT, options: ACTIVITY_KIND },
  { prop: 'department', label: LABEL_DEPARTMENT, type: FIELD_TYPES.REF, ref: ENDPOINTS.SUBDIVISION },
  { prop: 'organization', label: LABEL_ORGANIZATION, type: FIELD_TYPES.REF, ref: ENDPOINTS.IMPLEMENTATION_ORGANIZATIONS },
  { prop: 'act_number', label: REPORT_COLUMN_LABELS.act_number, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
  { prop: 'has_printed', label: REPORT_COLUMN_LABELS.has_printed, type: FIELD_TYPES.SELECT, options: YES_NO_OPTIONS },
  { prop: 'has_department_report', label: REPORT_COLUMN_LABELS.has_department_report, type: FIELD_TYPES.SELECT, options: YES_NO_OPTIONS },
  ...dateRangeFilters('act_date', REPORT_COLUMN_LABELS.act_date)
]
export const RULES = {
  activity_type: [requiredChange(TEXT_MSG_ACTIVITY_TYPE_REQUIRED)],
  organization: [requiredChange(TEXT_MSG_ORGANIZATION_REQUIRED)],
  act_date: [requiredChange(TEXT_MSG_ACT_DATE_REQUIRED)]
}
export function emptyForm() {
  return { ...emptyLearner(), course: '', activity_type: '', department: null, organization: null, act_date: '', act_number: '', has_printed: false, has_department_report: false }
}
