import { COLUMN_WIDTHS, TABLE_MIN_WIDTH } from '../constants/ui.js'

export function columnMinWidth(prop, width) {
  const result = COLUMN_WIDTHS[prop] ?? TABLE_MIN_WIDTH
  const explicit = Number(width)
  return explicit > 0 ? Math.max(result, explicit) : result
}
