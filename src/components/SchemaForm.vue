<template>
  <div>
    <div class="nir-form-subtitle">{{ title }}</div>
    <el-form :model="local" :rules="rules" ref="formRef" class="nir-form" label-position="top">
      <el-form-item v-for="f in fields" :key="f.prop" :label="f.label" :prop="f.prop" :required="isRequired(f)">
        <el-input v-if="f.type === FIELD_TYPES.TEXT" v-model="local[f.prop]" :placeholder="f.placeholder" :disabled="isFieldDisabled(f, local)" />
        <el-input v-else-if="f.type === FIELD_TYPES.NUMBER" v-model="local[f.prop]" type="number" :min="f.min" :max="f.max" :disabled="isFieldDisabled(f, local)" />
        <el-date-picker v-else-if="f.type === FIELD_TYPES.DATE" v-model="local[f.prop]" type="date" :value-format="DATE_VALUE_FORMAT" :disabled="isFieldDisabled(f, local)" class="nir-field-full" />
        <el-date-picker v-else-if="f.type === FIELD_TYPES.MONTH" v-model="local[f.prop]" type="month" :value-format="MONTH_VALUE_FORMAT" :disabled="isFieldDisabled(f, local)" class="nir-field-full" />
        <div v-else-if="f.type === FIELD_TYPES.DATE_MONTH" class="nir-date-month">
          <el-select :model-value="dateMode[f.prop] || DATE_MODE_MONTH" :disabled="isFieldDisabled(f, local)" @change="(v) => onModeChange(local, f.prop, v)" class="nir-date-mode">
            <el-option :value="DATE_MODE_DATE" :label="TEXT_DAY" />
            <el-option :value="DATE_MODE_MONTH" :label="TEXT_MONTH" />
          </el-select>
          <el-date-picker v-if="(dateMode[f.prop] || DATE_MODE_MONTH) === DATE_MODE_DATE" v-model="local[f.prop]" type="date" :value-format="DATE_VALUE_FORMAT" :disabled="isFieldDisabled(f, local)" class="nir-field-flex" />
          <el-date-picker v-else v-model="local[f.prop]" type="month" :value-format="MONTH_VALUE_FORMAT" :disabled="isFieldDisabled(f, local)" class="nir-field-flex" />
        </div>
        <el-select v-else-if="f.type === FIELD_TYPES.SELECT" v-model="local[f.prop]" class="nir-field-full" clearable filterable :disabled="isFieldDisabled(f, local)" :placeholder="f.placeholder || TEXT_CHOOSE">
          <el-option v-for="o in f.options" :key="o.value" :value="o.value" :label="o.label" />
        </el-select>
        <ReferenceSelect v-else-if="f.type === FIELD_TYPES.REF" :model-value="local[f.prop]" :endpoint="getEndpoint(f.ref)" :multiple="f.multiple" :disabled="isFieldDisabled(f, local)" :query-params="f.queryFn ? f.queryFn(local) : undefined" :placeholder="TEXT_CHOOSE" :add-route="f.addRoute || ''" :add-label="f.addLabel || ''" @update:modelValue="onRefChange(f.prop, $event)" />
        <LearnerPeriodListField v-else-if="f.type === FIELD_TYPES.LEARNER_PERIODS" v-model="local[f.prop]" :disabled="isFieldDisabled(f, local)" />
        <el-checkbox v-else-if="f.type === FIELD_TYPES.BOOL" v-model="local[f.prop]" :disabled="isFieldDisabled(f, local)" />
        <el-input v-else-if="f.type === FIELD_TYPES.TEXTAREA" v-model="local[f.prop]" type="textarea" :placeholder="f.placeholder" :disabled="isFieldDisabled(f, local)" />
        <el-input v-else v-model="local[f.prop]" :disabled="isFieldDisabled(f, local)" />
        <div v-if="f.hint" class="nir-form-hint">{{ f.hint }}</div>
        <div v-if="eventPreview && f.prop === eventPreview.watchProp && eventLoading && local[f.prop]" class="nir-event-info">
          <LoadingState />
        </div>
        <div v-else-if="eventPreview && f.prop === eventPreview.watchProp && eventInfo" class="nir-event-info">
          <el-descriptions :column="1" :size="UI_SIZE_SMALL" border>
            <el-descriptions-item :label="eventPreview.titleLabel">{{ eventInfo.title }}</el-descriptions-item>
            <el-descriptions-item :label="TEXT_START_DATE">{{ eventInfo.start_date }}</el-descriptions-item>
            <el-descriptions-item :label="TEXT_END_DATE">{{ eventInfo.end_date }}</el-descriptions-item>
            <el-descriptions-item :label="TEXT_FOUNDER">{{ eventInfo.founder_name || eventInfo.founder }}</el-descriptions-item>
            <el-descriptions-item :label="TEXT_CITY">{{ eventInfo.city }}</el-descriptions-item>
          </el-descriptions>
        </div>
      </el-form-item>
    </el-form>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
import { getEndpoint } from '../constants/tables.js'
import { isRequired, isFieldDisabled, emptyFieldValue, applyLearnerExclusive } from '../features/_shared.js'
import { isEmptyValue } from '../constants/api.js'
import {
  DATE_VALUE_FORMAT,
  MONTH_VALUE_FORMAT
} from '../constants/formats.js'
import { TEXT_CHOOSE, TEXT_DAY, TEXT_MONTH, TEXT_START_DATE, TEXT_END_DATE, TEXT_FOUNDER, TEXT_CITY } from '../constants/texts.js'
import { FIELD_TYPES } from '../constants/fieldTypes.js'
import { UI_SIZE_SMALL } from '../constants/ui.js'
import { UPDATE_MODEL_EVENT } from '../constants/events.js'
import ReferenceSelect from './ReferenceSelect.vue'
import LearnerPeriodListField from './LearnerPeriodListField.vue'
import LoadingState from './LoadingState.vue'
import { useSyncedLocal } from '../composables/useSyncedLocal.js'
import { useDateMonth, DATE_MODE_DATE, DATE_MODE_MONTH } from '../composables/useDateMonth.js'
import { useEventInfo } from '../composables/useEventInfo.js'

const props = defineProps({
  modelValue: { type: Object, default: () => ({}) },
  fields: { type: Array, default: () => [] },
  rules: { type: Object, default: () => ({}) },
  title: { type: String, default: '' },

  eventPreview: { type: Object, default: null }
})
const emit = defineEmits([UPDATE_MODEL_EVENT])

const { dateMode, applyModel, onModeChange } = useDateMonth(props.fields)
const { local } = useSyncedLocal(props, emit, (v) => applyModel(v))
const formRef = ref(null)
const { eventInfo, loading: eventLoading } = useEventInfo(
  props.eventPreview?.endpoint,
  props.eventPreview ? () => local.value[props.eventPreview.watchProp] : null
)

function onRefChange(prop, val) {
  applyLearnerExclusive(local.value, prop, val, null)
}

watch(
  local,
  (form) => {
    if (!form) return
    for (const f of props.fields) {
      if (typeof f.clearWhen === 'function' && f.clearWhen(form) && !isEmptyValue(form[f.prop])) {
        form[f.prop] = emptyFieldValue(f)
      }
    }
  },
  { deep: true, immediate: true }
)

for (const f of props.fields) {
  if (!f.autoFromRef) continue
  const { eventInfo } = useEventInfo(f.autoFromRef.refEndpoint, () =>
    local.value ? local.value[f.autoFromRef.refProp] : null
  )
  watch(eventInfo, (info) => {
    if (!info || !local.value || isEmptyValue(local.value[f.autoFromRef.refProp])) return
    const value = info[f.autoFromRef.sourceProp]
    if (!isEmptyValue(value) && local.value[f.prop] !== value) {
      local.value[f.prop] = value
    }
  })
}

async function validate() {
  if (!formRef.value) return true
  try {
    await formRef.value.validate()
    return true
  } catch (e) {
    return false
  }
}
defineExpose({ validate })
</script>
