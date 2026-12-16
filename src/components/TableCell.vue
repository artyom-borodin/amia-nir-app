<template>
  <span v-if="prop === TABLE_ID_PROP" class="nir-id-badge">#{{ cellValue }}</span>
  <el-popover v-else-if="hasCardPopover" v-bind="ENTITY_POPOVER_ATTRS">
    <template #reference>
      <span class="nir-cell nir-cell-card-trigger" @mouseenter="prefetchCard" @mouseleave="cancelPrefetch">
        <span class="nir-cell-trigger-text">{{ triggerText }}</span>
        <span v-if="extraCount > 0" class="nir-cell-more-badge">{{ formatMoreCount(extraCount) }}</span>
      </span>
    </template>
    <LoadingState v-if="cardsLoading" />
    <div v-else-if="cards && cards.length > 1" class="nir-entity-popover-list-wrap">
      <div class="nir-entity-popover-head">
        <span class="nir-entity-popover-head-title">{{ TEXT_GROUP_MEMBERS_TITLE }}</span>
        <span class="nir-entity-popover-head-count">{{ cards.length }}</span>
      </div>
      <div class="nir-entity-card-list">
        <EntityCard v-for="(c, idx) in cards" :key="idx" :card="c" class="nir-entity-card-item" />
      </div>
    </div>
    <EntityCard v-else-if="cards && cards.length" :card="cards[0]" />
  </el-popover>
  <el-tag
    v-else-if="isTopResultValue(cellValue)"
    :size="UI_SIZE_SMALL"
    :type="BTN_SUCCESS"
    :effect="TAG_EFFECT_LIGHT"
    :title="formattedValue"
    class="nir-cell-tag"
  >
    {{ formattedValue }}
  </el-tag>
  <span v-else class="nir-cell" :title="formattedValue" @mouseenter="prefetchCard" @mouseleave="cancelPrefetch">{{ formattedValue }}</span>
</template>

<script setup>
import { computed } from 'vue'
import {
  TABLE_ID_PROP,
  UI_SIZE_SMALL,
  TAG_EFFECT_LIGHT,
  ENTITY_POPOVER_ATTRS,
  MULTI_CARD_PREVIEW_LIMIT,
  BTN_SUCCESS
} from '../constants/ui.js'
import { LIST_JOINER } from '../constants/formats.js'
import { TEXT_GROUP_MEMBERS_TITLE, formatMoreCount } from '../constants/texts.js'
import { TABLE_MEMBERS_COUNT_PROP } from '../constants/tables.js'
import { formatTableCell, isTopResultValue } from '../utils/format.js'
import { resolveCellCardData } from '../utils/entityCards.js'
import { useDictionariesStore } from '../stores/dictionaries.js'
import { useCardPrefetch } from '../composables/useCardPrefetch.js'
import EntityCard from './EntityCard.vue'
import LoadingState from './LoadingState.vue'

const props = defineProps({
  row: { type: Object, default: null },
  prop: { type: String, default: '' },
  value: { type: [String, Number, Boolean, Array, Object], default: undefined }
})

const store = useDictionariesStore()

const cellValue = computed(() => {
  if (props.value !== undefined) return props.value
  return props.row && props.prop ? props.row[props.prop] : ''
})

const cardData = computed(() => resolveCellCardData(props.row, props.prop, store))
const cards = computed(() => cardData.value.cards)
const cardRefs = computed(() => cardData.value.refs)

const cardsLoading = computed(() =>
  cardRefs.value.some((ref) => store.isCardPending(ref.endpoint, ref.id))
)

const hasCardPopover = computed(() => {
  if (cards.value?.length > 1) return true
  if (cards.value?.[0]?.rich) return true
  return cardRefs.value.length > 0
})

const formattedValue = computed(() => formatTableCell(cellValue.value))

const triggerText = computed(() => {
  if (!cards.value || !cards.value.length) return formattedValue.value
  if (props.prop === TABLE_MEMBERS_COUNT_PROP) return formattedValue.value
  if (cards.value.length > 1) {
    return cards.value
      .slice(0, MULTI_CARD_PREVIEW_LIMIT)
      .map((c) => c.title)
      .filter(Boolean)
      .join(LIST_JOINER)
  }
  return formattedValue.value || cards.value[0].title
})

const extraCount = computed(() => {
  if (props.prop === TABLE_MEMBERS_COUNT_PROP) return 0
  if (!cards.value || cards.value.length <= MULTI_CARD_PREVIEW_LIMIT) return 0
  return cards.value.length - MULTI_CARD_PREVIEW_LIMIT
})

const { prefetchCard, cancelPrefetch } = useCardPrefetch(() => cardRefs.value)
</script>
