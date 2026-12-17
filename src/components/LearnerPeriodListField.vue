<template>
  <div class="nir-learner-periods">
    <div v-if="items.length === 0" class="nir-form-hint">{{ TEXT_NO_PERFORMERS }}</div>
    <div v-for="(item, idx) in items" :key="idx" class="nir-learner-period-row">
      <div class="nir-learner-period-head">
        <span class="nir-learner-period-title">{{ LABEL_PERFORMER }} {{ idx + 1 }}</span>
        <el-button
          link
          :type="BTN_DANGER"
          :size="UI_SIZE_SMALL"
          :disabled="disabled"
          @click="removeItem(idx)"
        >
          {{ TEXT_DELETE }}
        </el-button>
      </div>
      <div class="nir-learner-period-learners">
        <div v-for="def in LEARNER_DEFS" :key="def.prop" class="nir-learner-period-learner">
          <label class="nir-learner-period-label">{{ def.label }}</label>
          <ReferenceSelect
            :model-value="item[def.prop]"
            :endpoint="getEndpoint(def.ref)"
            :disabled="disabled"
            :placeholder="TEXT_CHOOSE"
            @update:modelValue="(v) => onLearnerChange(item, def.prop, v)"
          />
        </div>
      </div>
      <div class="nir-learner-period-dates">
        <div class="nir-learner-period-date">
          <label class="nir-learner-period-label">{{ LABEL_PARTICIPATION_START_DATE }}</label>
          <el-date-picker
            v-model="item.participation_start_date"
            type="date"
            :value-format="DATE_VALUE_FORMAT"
            :disabled="disabled"
            clearable
            class="nir-field-full"
          />
        </div>
        <div class="nir-learner-period-date">
          <label class="nir-learner-period-label">{{ LABEL_PARTICIPATION_END_DATE }}</label>
          <el-date-picker
            v-model="item.participation_end_date"
            type="date"
            :value-format="DATE_VALUE_FORMAT"
            :disabled="disabled"
            clearable
            class="nir-field-full"
          />
        </div>
      </div>
    </div>
    <el-button :size="UI_SIZE_SMALL" :disabled="disabled" @click="addItem">
      {{ TEXT_ADD_PERFORMER }}
    </el-button>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import ReferenceSelect from './ReferenceSelect.vue'
import { getEndpoint } from '../constants/tables.js'
import { LEARNER_DEFS, applyLearnerExclusive, emptyLearnerPeriod } from '../features/_shared.js'
import { LABEL_PERFORMER, LABEL_PARTICIPATION_START_DATE, LABEL_PARTICIPATION_END_DATE } from '../constants/labels.js'
import { TEXT_DELETE, TEXT_CHOOSE, TEXT_ADD_PERFORMER, TEXT_NO_PERFORMERS } from '../constants/texts.js'
import { DATE_VALUE_FORMAT } from '../constants/formats.js'
import { BTN_DANGER, UI_SIZE_SMALL } from '../constants/ui.js'
import { UPDATE_MODEL_EVENT } from '../constants/events.js'

const props = defineProps({
  modelValue: { type: Array, default: () => [] },
  disabled: { type: Boolean, default: false }
})
const emit = defineEmits([UPDATE_MODEL_EVENT])

const items = computed(() => (Array.isArray(props.modelValue) ? props.modelValue : []))

function addItem() {
  emit(UPDATE_MODEL_EVENT, [...items.value, emptyLearnerPeriod()])
}

function removeItem(idx) {
  emit(UPDATE_MODEL_EVENT, items.value.filter((_, i) => i !== idx))
}

function onLearnerChange(item, prop, value) {
  const nextItem = { ...item }
  applyLearnerExclusive(nextItem, prop, value, null)
  emit(UPDATE_MODEL_EVENT, items.value.map((it) => (it === item ? nextItem : it)))
}
</script>
