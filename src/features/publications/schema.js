import { PUB_KIND, YES_NO_OPTIONS } from '../../constants/choices.js'
import { ENDPOINTS } from '../../constants/endpoints.js'
import { FIELD_TYPES } from '../../constants/fieldTypes.js'
import { LABEL_LEARNER, LABEL_PROBLEM_GROUP, LABEL_PUB_TYPE, LABEL_CONFERENCE_LINK, LABEL_SUPERVISOR, LABEL_COURSE, LABEL_ACCEPTED_FOR_PUBLICATION, LABEL_INFO_RECEIVED_DATE } from '../../constants/labels.js'
import { REPORT_COLUMN_LABELS } from '../../constants/reports.js'
import { TEXT_MSG_COURSE_REQUIRED, TEXT_MSG_SUPERVISOR_REQUIRED, TEXT_MSG_PUB_TYPE_REQUIRED, TEXT_MSG_INFO_RECEIVED_DATE_REQUIRED, requiredTitleMsg } from '../../constants/texts.js'
import { TABLE_STUDENT_FIO_PROP, TABLE_COURSE_PROP } from '../../constants/tables.js'
import { requiredBlur, requiredChange } from '../../constants/validation.js'
import { isEmptyValue } from '../../constants/api.js'
import { ID_COLUMN, LEARNER_FIELDS, LEARNER_FILTERS, PARTICIPANT_FIELDS, PARTICIPANT_FILTERS, emptyLearner, getLearnerQuery, LOOKUP_ICONTAINS, dateRangeFilters } from '../_shared.js'

function hasConferenceLink(form) {
  return !isEmptyValue(form?.conference_link)
}
function isAccepted(form) {
  return Boolean(form?.accepted_for_publication)
}

export const FIELDS = [
  ...LEARNER_FIELDS,
  PARTICIPANT_FIELDS.course,
  PARTICIPANT_FIELDS.supervisor,
  { prop: 'title', label: REPORT_COLUMN_LABELS.title, type: FIELD_TYPES.TEXT, required: true },
  { prop: 'pub_type', label: LABEL_PUB_TYPE, type: FIELD_TYPES.SELECT, required: true, options: PUB_KIND },
  { prop: 'conference_link', label: LABEL_CONFERENCE_LINK, type: FIELD_TYPES.REF, required: false, ref: ENDPOINTS.CONFERENCE_PARTS, queryFn: getLearnerQuery },
  {
    prop: 'info_received_date',
    label: LABEL_INFO_RECEIVED_DATE,
    type: FIELD_TYPES.DATE,
    required: true,
    disabledWhen: hasConferenceLink,
    autoFromRef: { refProp: 'conference_link', refEndpoint: ENDPOINTS.CONFERENCE_PARTS, sourceProp: 'conference_start_date' }
  },
  { prop: 'accepted_for_publication', label: LABEL_ACCEPTED_FOR_PUBLICATION, type: FIELD_TYPES.BOOL, required: false },
  {
    prop: 'output_data',
    label: REPORT_COLUMN_LABELS.output_data,
    type: FIELD_TYPES.TEXTAREA,
    required: false,
    disabledWhen: isAccepted,
    clearWhen: isAccepted
  },
  { prop: 'has_electronic', label: REPORT_COLUMN_LABELS.has_electronic, type: FIELD_TYPES.BOOL, required: false },
  { prop: 'has_print', label: REPORT_COLUMN_LABELS.has_print, type: FIELD_TYPES.BOOL, required: false },
  PARTICIPANT_FIELDS.problem_group
]
export const COLUMNS = [
  ID_COLUMN,
  { prop: TABLE_STUDENT_FIO_PROP, label: LABEL_LEARNER },
  { prop: TABLE_COURSE_PROP, label: LABEL_COURSE },
  { prop: 'supervisor_display', label: LABEL_SUPERVISOR },
  { prop: 'title', label: REPORT_COLUMN_LABELS.title },
  { prop: 'get_pub_type', label: LABEL_PUB_TYPE },
  { prop: 'accepted_for_publication', label: LABEL_ACCEPTED_FOR_PUBLICATION },
  { prop: 'info_received_date', label: LABEL_INFO_RECEIVED_DATE },
  { prop: 'output_data', label: REPORT_COLUMN_LABELS.output_data },
  { prop: 'has_electronic', label: REPORT_COLUMN_LABELS.has_electronic },
  { prop: 'has_print', label: REPORT_COLUMN_LABELS.has_print },
  { prop: 'conference_title', label: REPORT_COLUMN_LABELS.conference_title },
  { prop: 'problem_group_name', label: LABEL_PROBLEM_GROUP }
]
export const FILTERS = [
  ...LEARNER_FILTERS,
  PARTICIPANT_FILTERS.course,
  PARTICIPANT_FILTERS.supervisor,
  { prop: 'title', label: REPORT_COLUMN_LABELS.title, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
  { prop: 'pub_type', label: LABEL_PUB_TYPE, type: FIELD_TYPES.SELECT, options: PUB_KIND },
  { prop: 'output_data', label: REPORT_COLUMN_LABELS.output_data, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
  { prop: 'accepted_for_publication', label: LABEL_ACCEPTED_FOR_PUBLICATION, type: FIELD_TYPES.SELECT, options: YES_NO_OPTIONS },
  ...dateRangeFilters('info_received_date', LABEL_INFO_RECEIVED_DATE),
  { prop: 'has_electronic', label: REPORT_COLUMN_LABELS.has_electronic, type: FIELD_TYPES.SELECT, options: YES_NO_OPTIONS },
  { prop: 'has_print', label: REPORT_COLUMN_LABELS.has_print, type: FIELD_TYPES.SELECT, options: YES_NO_OPTIONS },
  { prop: 'conference_link', label: LABEL_CONFERENCE_LINK, type: FIELD_TYPES.REF, ref: ENDPOINTS.CONFERENCE_PARTS, queryFn: getLearnerQuery },
  PARTICIPANT_FILTERS.problem_group
]
export const RULES = {
  course: [requiredChange(TEXT_MSG_COURSE_REQUIRED)],
  supervisor: [requiredChange(TEXT_MSG_SUPERVISOR_REQUIRED)],
  title: [requiredBlur(requiredTitleMsg('статьи'))],
  pub_type: [requiredChange(TEXT_MSG_PUB_TYPE_REQUIRED)],
  info_received_date: [requiredChange(TEXT_MSG_INFO_RECEIVED_DATE_REQUIRED)]
}
export function emptyForm() {
  return {
    ...emptyLearner(),
    course: '',
    supervisor: null,
    title: '',
    pub_type: '',
    output_data: '',
    accepted_for_publication: false,
    info_received_date: '',
    has_electronic: false,
    has_print: false,
    conference_link: null,
    problem_group: null
  }
}
