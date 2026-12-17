import { FIELD_TYPES } from '../../constants/fieldTypes.js'
import {
  LABEL_RESEARCH_WORK_NAME,
  LABEL_REPORT_APPROVAL_DATE,
  LABEL_BASIS,
  LABEL_PLAN_ITEM,
  LABEL_ADDITIONAL_INFO,
  LABEL_PERFORMERS
} from '../../constants/labels.js'
import {
  TEXT_START_DATE,
  TEXT_END_DATE,
  TEXT_MSG_START_DATE_REQUIRED,
  TEXT_MSG_END_DATE_REQUIRED,
  requiredTitleMsg
} from '../../constants/texts.js'
import { requiredBlur, requiredChange } from '../../constants/validation.js'
import {
  ID_COLUMN,
  LEARNER_FILTERS,
  LOOKUP_ICONTAINS,
  dateRangeFilters
} from '../_shared.js'

export const FIELDS = [
  { prop: 'name', label: LABEL_RESEARCH_WORK_NAME, type: FIELD_TYPES.TEXT, required: true },
  { prop: 'start_date', label: TEXT_START_DATE, type: FIELD_TYPES.DATE, required: true },
  { prop: 'end_date', label: TEXT_END_DATE, type: FIELD_TYPES.DATE, required: true },
  { prop: 'report_approval_date', label: LABEL_REPORT_APPROVAL_DATE, type: FIELD_TYPES.DATE, required: false },
  { prop: 'basis', label: LABEL_BASIS, type: FIELD_TYPES.TEXTAREA, required: false },
  { prop: 'plan_item', label: LABEL_PLAN_ITEM, type: FIELD_TYPES.TEXT, required: false },
  { prop: 'additional_info', label: LABEL_ADDITIONAL_INFO, type: FIELD_TYPES.TEXTAREA, required: false },
  { prop: 'performers', label: LABEL_PERFORMERS, type: FIELD_TYPES.LEARNER_PERIODS, required: false }
]

export const COLUMNS = [
  ID_COLUMN,
  { prop: 'name', label: LABEL_RESEARCH_WORK_NAME },
  { prop: 'start_date', label: TEXT_START_DATE },
  { prop: 'end_date', label: TEXT_END_DATE },
  { prop: 'report_approval_date', label: LABEL_REPORT_APPROVAL_DATE },
  { prop: 'basis', label: LABEL_BASIS },
  { prop: 'plan_item', label: LABEL_PLAN_ITEM },
  { prop: 'additional_info', label: LABEL_ADDITIONAL_INFO },
  { prop: 'performers_fio', label: LABEL_PERFORMERS }
]

export const FILTERS = [
  { prop: 'name', label: LABEL_RESEARCH_WORK_NAME, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
  { prop: 'basis', label: LABEL_BASIS, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
  { prop: 'plan_item', label: LABEL_PLAN_ITEM, type: FIELD_TYPES.TEXT, lookup: LOOKUP_ICONTAINS },
  ...dateRangeFilters('start_date', TEXT_START_DATE),
  ...dateRangeFilters('end_date', TEXT_END_DATE),
  ...dateRangeFilters('report_approval_date', LABEL_REPORT_APPROVAL_DATE),
  ...LEARNER_FILTERS
]

export const RULES = {
  name: [requiredBlur(requiredTitleMsg('научно-исследовательской работы'))],
  start_date: [requiredChange(TEXT_MSG_START_DATE_REQUIRED)],
  end_date: [requiredChange(TEXT_MSG_END_DATE_REQUIRED)]
}

export function emptyForm() {
  return {
    name: '',
    start_date: '',
    end_date: '',
    report_approval_date: '',
    basis: '',
    plan_item: '',
    additional_info: '',
    performers: []
  }
}
