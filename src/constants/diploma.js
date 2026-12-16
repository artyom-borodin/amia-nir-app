import { DIPLOMA_1_VALUE, DIPLOMA_2_VALUE, DIPLOMA_3_VALUE } from './choices.js'

const DIPLOMA_FILTER_ANY = 'any'
const DIPLOMA_FILTER_NONE = 'none'
const DIPLOMA_FILTER_D1 = '1'
const DIPLOMA_FILTER_D2 = '2'
const DIPLOMA_FILTER_D3 = '3'
export const DIPLOMA_TRUE = 'true'
export const DIPLOMA_FALSE = 'false'
const DIPLOMA_EMPTY = ''

export function encodeDiploma(v) {
  return {
    diploma_any: v === DIPLOMA_FILTER_ANY ? DIPLOMA_TRUE : v === DIPLOMA_FILTER_NONE ? DIPLOMA_FALSE : DIPLOMA_EMPTY,
    diploma_1: v === DIPLOMA_FILTER_D1 ? DIPLOMA_TRUE : DIPLOMA_EMPTY,
    diploma_2: v === DIPLOMA_FILTER_D2 ? DIPLOMA_TRUE : DIPLOMA_EMPTY,
    diploma_3: v === DIPLOMA_FILTER_D3 ? DIPLOMA_TRUE : DIPLOMA_EMPTY
  }
}

function isOn(v) {
  return v === true || v === DIPLOMA_TRUE
}

export function decodeDiploma(model) {
  if (isOn(model.diploma_any)) return DIPLOMA_FILTER_ANY
  if (model.diploma_any === DIPLOMA_FALSE || model.diploma_any === false) return DIPLOMA_FILTER_NONE
  if (isOn(model.diploma_1)) return DIPLOMA_FILTER_D1
  if (isOn(model.diploma_2)) return DIPLOMA_FILTER_D2
  if (isOn(model.diploma_3)) return DIPLOMA_FILTER_D3
  return DIPLOMA_EMPTY
}

export const DIPLOMA_OPTIONS = [
  { value: DIPLOMA_FILTER_ANY, label: 'С дипломом (любой)' },
  { value: DIPLOMA_FILTER_D1, label: DIPLOMA_1_VALUE },
  { value: DIPLOMA_FILTER_D2, label: DIPLOMA_2_VALUE },
  { value: DIPLOMA_FILTER_D3, label: DIPLOMA_3_VALUE },
  { value: DIPLOMA_FILTER_NONE, label: 'Без диплома' }
]
