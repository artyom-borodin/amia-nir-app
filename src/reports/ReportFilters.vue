<template>
  <template v-for="f in REPORT_FILTER_DEFS" :key="f.prop">
    <el-form-item v-if="shown(f.prop)" :label="f.label">
      <ReferenceSelect v-if="f.type === FIELD_TYPES.REF" :model-value="modelValue[f.prop]" :endpoint="f.ref" :label-field="f.labelField" :placeholder="TEXT_ALL" @update:modelValue="setField(f.prop, $event)" />
      <el-select v-else-if="f.type === FIELD_TYPES.SELECT" :model-value="modelValue[f.prop]" clearable :placeholder="TEXT_ALL" @update:modelValue="setField(f.prop, $event)">
        <el-option v-for="o in f.options" :key="o.value" :value="o.value" :label="o.label" />
      </el-select>
      <el-input v-else :model-value="modelValue[f.prop]" clearable :placeholder="TEXT_ALL" @update:modelValue="setField(f.prop, $event)" />
    </el-form-item>
  </template>
  <el-form-item v-if="shown(REPORT_DIPLOMA_KEY)" :label="LABEL_DIPLOMA">
    <el-select :model-value="diplomaValue" clearable :placeholder="TEXT_ALL" @update:modelValue="setDiploma($event)">
      <el-option v-for="o in DIPLOMA_OPTIONS" :key="o.value" :value="o.value" :label="o.label" />
    </el-select>
  </el-form-item>
</template>

<script setup>
import { computed } from 'vue'
import ReferenceSelect from '../components/ReferenceSelect.vue'
import { TEXT_ALL } from '../constants/texts.js'
import { FIELD_TYPES } from '../constants/fieldTypes.js'
import { LABEL_DIPLOMA } from '../constants/labels.js'
import { UPDATE_MODEL_EVENT } from '../constants/events.js'
import { applyLearnerExclusive } from '../features/_shared.js'
import {
  REPORT_FILTER_DEFS,
  REPORT_DIPLOMA_KEY
} from '../constants/reports.js'
import { DIPLOMA_OPTIONS, decodeDiploma, encodeDiploma } from '../constants/diploma.js'

const props = defineProps({
  modelValue: { type: Object, default: () => ({}) },
  fields: { type: Array, default: null }
})

const emit = defineEmits([UPDATE_MODEL_EVENT])

function shown(key) {
  return !props.fields || props.fields.includes(key)
}

const diplomaValue = computed(() => decodeDiploma(props.modelValue))

function setField(prop, val) {
  const next = { ...props.modelValue }
  applyLearnerExclusive(next, prop, val, '')
  emit(UPDATE_MODEL_EVENT, next)
}

function setDiploma(val) {
  const v = val == null ? '' : val
  emit(UPDATE_MODEL_EVENT, { ...props.modelValue, ...encodeDiploma(v) })
}
</script>
