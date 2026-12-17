import {
  TABLE_GROUP_RESULTS,
  TABLE_GROUP_DICTS,
  MENU_GROUP_REPORTS,
  TABLE_STUDENT_FIO_PROP,
  TABLE_MEMBERS_COUNT_PROP,
  TABLE_COURSE_PROP
} from './tables.js'

export const UI_PAGE_SIZE = 20
export const DELETE_BATCH_SIZE = 10
export const UI_DICT_CACHE_LIMIT = 2000
export const UI_DICT_SEARCH_LIMIT = 50
export const UI_SEARCH_DEBOUNCE_MS = 300
export const UI_BLOB_REVOKE_TIMEOUT_MS = 1000
export const UI_ROUTE_LOAD_TIMEOUT_MS = 15000
export const UI_MOBILE_BP = 768

export const TABLE_ID_WIDTH = 88
export const TABLE_SELECTION_WIDTH = 46
export const TABLE_ACTIONS_WIDTH = 200
const TABLE_MAX_HEIGHT = 'var(--nir-table-max-h, var(--nir-table-max-h-fallback))'
export const TABLE_SUMMARY_LABEL_MIN_WIDTH = 240
export const TABLE_SUMMARY_VALUE_MIN_WIDTH = 140
export const TABLE_SUMMARY_VALUE_WIDTH = 170
export const TABLE_MIN_WIDTH = 150

export const COLUMN_WIDTHS = Object.freeze({
  title: 280,
  report_title: 280,
  work_title: 280,
  exhibition_title: 280,
  circle_name: 280,
  name: 280,
  members_fio: 280,
  fio: 220,
  student: 220,
  pps: 220,
  supervisor: 220,
  [TABLE_STUDENT_FIO_PROP]: 220,
  supervisor_display: 220,
  president_fund: 220,
  label: 240,
  category: 240,
  department: 240,
  faculty: 240,
  circle: 240,
  founder: 240,
  founder_name: 240,
  subdivision: 240,
  group: 240,
  group_name: 240,
  organization_name: 240,
  organization: 240,
  problem_group_name: 240,
  conference_title: 240,
  contest_title: 240,
  learner_category: 240,
  output_data: 240,
  get_activity_type: 200,
  activity_type: 200,
  conference_level: 170,
  contest_level: 170,
  get_level: 170,
  reports_count: 170,
  gifted_db: 170,
  get_pub_type: 170,
  pub_type: 170,
  get_result_category: 170,
  year: 130,
  academic_year: 130,
  date: 130,
  act_date: 130,
  result_date: 130,
  start_date: 130,
  end_date: 130,
  conference_start_date: 130,
  conference_end_date: 130,
  contest_start_date: 130,
  contest_end_date: 130,
  get_work_type: 130,
  work_type: 130,
  diploma_1: 130,
  diploma_2: 130,
  diploma_3: 130,
  has_certificate: 130,
  has_printed: 130,
  has_department_report: 130,
  has_electronic: 130,
  has_print: 130,
  accepted_for_publication: 180,
  info_received_date: 170,
  report_approval_date: 150,
  basis: 240,
  plan_item: 200,
  additional_info: 280,
  performers_fio: 280,
  performers_count: 150,
  department_name: 130,
  city: 130,
  conference_city: 130,
  contest_city: 130,
  act_number: 130,
  order_number: 130,
  get_result: 130,
  result: 130,
  course: 120,
  [TABLE_COURSE_PROP]: 120,
  [TABLE_MEMBERS_COUNT_PROP]: 120,
  members: 120
})

export const PAGE_SIZES = [10, 20, 50, 100]
export const PAGER_COUNT = 5

export const VISIBLE_FILTERS = 5
export const SORT_DESC = 'descending'
export const ORDER_DESC_PREFIX = '-'

export const SIDEBAR_MIN_WIDTH = 0
export const SIDEBAR_WIDTH_VAR = '--nir-sidebar-custom-w'
export const DRAWER_FORM_SIZE = 'var(--nir-drawer-form-size)'
export const DRAWER_DRILL_SIZE = 'var(--nir-drawer-drill-size)'
export const EXPORT_DIALOG_WIDTH = 'var(--nir-export-dialog-w)'
export const DRAWER_MIN_WIDTH = 320
export const DRAWER_MAX_WIDTH_RATIO = 0.9

const TABLE_LAYOUT_AUTO = 'auto'
export const TABLE_SORT_CUSTOM = 'custom'
export const TABLE_FIXED_RIGHT = 'right'
export const TABLE_ID_PROP = 'id'
export const PAGINATION_LAYOUT = 'total, sizes, prev, pager, next'

function onTableCellMouseEnter(_row, column, cell) {
  if (!column || !column.property || column.property === TABLE_ID_PROP || !cell) return
  if (cell.querySelector('.nir-cell-card-trigger')) {
    cell.removeAttribute('title')
    return
  }
  const text = cell.textContent ? cell.textContent.trim() : ''
  if (text) cell.title = text
}

export const TABLE_ATTRS = Object.freeze({
  stripe: true,
  fit: true,
  scrollbarAlwaysOn: true,
  tableLayout: TABLE_LAYOUT_AUTO,
  maxHeight: TABLE_MAX_HEIGHT,
  onCellMouseEnter: onTableCellMouseEnter
})

export const UI_CARD_SHADOW = 'never'
export const UI_SIZE_SMALL = 'small'
export const BTN_PRIMARY = 'primary'
export const BTN_DANGER = 'danger'
export const BTN_INFO = 'info'
export const BTN_SUCCESS = 'success'
export const BTN_WARNING = 'warning'

export const CONFIRM_BOX_CLASS = 'nir-confirm-box'
export const TABLE_HEADER_CELL_CLASS = 'nir-th'
export const TABLE_FOOTER_CLASS = 'nir-table-footer'
export const REPORT_FOOTER_CLASS = 'nir-report-footer'
export const FILTER_EXTRA_CLASS = 'nir-extra'
export const CONFIRM_DANGER_BTN_CLASS = 'el-button--danger'
export const REF_POPPER_CLASS = 'nir-ref-popper'
const ENTITY_POPOVER_CLASS = 'nir-entity-popover'
const POPOVER_TRIGGER_HOVER = 'hover'
const POPOVER_WIDTH = 'var(--nir-ref-popper-w)'
export const POPOVER_SHOW_AFTER_MS = 200
const POPOVER_HIDE_AFTER_MS = 80
const POPOVER_PLACEMENT = 'top-start'
export const MULTI_CARD_PREVIEW_LIMIT = 2
export const SHORT_META_LIMIT = 3

export const ENTITY_POPOVER_ATTRS = Object.freeze({
  trigger: POPOVER_TRIGGER_HOVER,
  width: POPOVER_WIDTH,
  placement: POPOVER_PLACEMENT,
  showAfter: POPOVER_SHOW_AFTER_MS,
  hideAfter: POPOVER_HIDE_AFTER_MS,
  popperClass: ENTITY_POPOVER_CLASS
})

export const TAG_EFFECT_LIGHT = 'light'
const REF_OPTION_BADGE_CLASS = 'nir-ref-option-badge'

export const CARD_TAG_ATTRS = Object.freeze({
  size: UI_SIZE_SMALL,
  effect: TAG_EFFECT_LIGHT,
  class: REF_OPTION_BADGE_CLASS
})

export const MENU_OPENED_DEFAULT = Object.freeze([
  TABLE_GROUP_RESULTS,
  MENU_GROUP_REPORTS,
  TABLE_GROUP_DICTS
])

export const CHART_COLOR_PALETTE = Object.freeze([
  '#1b4f9c',
  '#0d7490',
  '#157347',
  '#b45309',
  '#5b4b8a',
  '#b91c1c'
])
export const CHART_LINE_WIDTH = 2.5
export const CHART_SYMBOL_SIZE = 7
export const CHART_BAR_MAX_WIDTH = 36
export const CHART_AREA_OPACITY = 0.08
export const CHART_GRID_PAD = Object.freeze({
  top: 56,
  right: 24,
  bottom: 28,
  left: 40,
  containLabel: true
})

export const POINTER_MOVE_EVT = 'pointermove'
export const POINTER_UP_EVT = 'pointerup'
export const WINDOW_RESIZE_EVT = 'resize'
export const END_REACHED_BOTTOM = 'bottom'

export const DICT_VALUE_FIELD = 'id'
export const DICT_LABEL_FIELD = 'name'
export const DICT_FULL_NAME_FIELD = 'get_full_name'
export const DICT_SUBDIVISION_FIELD = 'subdivision_name'
