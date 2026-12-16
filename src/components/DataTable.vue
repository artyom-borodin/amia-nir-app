<template>
  <el-card class="nir-table-card" :shadow="UI_CARD_SHADOW">
    <div class="nir-table-scroll">
      <el-table
        v-bind="TABLE_ATTRS"
        :data="rows"
        :row-key="TABLE_ID_PROP"
        v-loading="loading"
        :element-loading-text="TEXT_LOADING"
        :empty-text="TEXT_EMPTY"
        :header-cell-class-name="TABLE_HEADER_CELL_CLASS"
        class="nir-table"
        @sort-change="$emit(EMIT_SORT_CHANGE, $event)"
        @selection-change="$emit(EMIT_SELECTION_CHANGE, $event)"
      >
        <el-table-column
          type="selection"
          :width="TABLE_SELECTION_WIDTH"
          align="center"
        />
        <el-table-column
          v-for="c in normalizedColumns"
          :key="c.prop"
          :prop="c.prop"
          :label="c.label"
          :min-width="c.minWidth"
          :width="c.width"
          :fixed="c.fixed"
          :sortable="TABLE_SORT_CUSTOM"
        >
          <template #default="scope">
            <TableCell :row="scope.row" :prop="c.prop" />
          </template>
        </el-table-column>
        <el-table-column
          :label="TEXT_ACTIONS"
          :min-width="TABLE_ACTIONS_WIDTH"
          :width="TABLE_ACTIONS_WIDTH"
          :fixed="actionsFixed"
        >
          <template #default="scope">
            <div class="nir-actions">
              <el-button link :type="BTN_PRIMARY" :size="UI_SIZE_SMALL" :icon="EditPen" class="nir-action-link" @click="$emit(EMIT_EDIT, scope.row)">{{ TEXT_EDIT }}</el-button>
              <span class="nir-action-sep" aria-hidden="true" />
              <el-button link :type="BTN_DANGER" :size="UI_SIZE_SMALL" :icon="Delete" class="nir-action-link" @click="$emit(EMIT_REMOVE, scope.row)">{{ TEXT_DELETE }}</el-button>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <NirPagination :page="page" :page-size="pageSize" :total="total" :footer-class="TABLE_FOOTER_CLASS" @page-change="$emit(EMIT_PAGE_CHANGE, $event)" @size-change="$emit(EMIT_SIZE_CHANGE, $event)" />
  </el-card>
</template>

<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'
import { EditPen, Delete } from '@element-plus/icons-vue'
import {
  UI_PAGE_SIZE,
  TABLE_ID_WIDTH,
  TABLE_SELECTION_WIDTH,
  TABLE_ACTIONS_WIDTH,
  UI_CARD_SHADOW,
  UI_SIZE_SMALL,
  BTN_PRIMARY,
  BTN_DANGER,
  TABLE_SORT_CUSTOM,
  TABLE_FIXED_RIGHT,
  TABLE_ID_PROP,
  TABLE_ATTRS,
  WINDOW_RESIZE_EVT,
  TABLE_HEADER_CELL_CLASS,
  TABLE_FOOTER_CLASS
} from '../constants/ui.js'
import { columnMinWidth } from '../utils/columnWidth.js'
import { TEXT_EMPTY, TEXT_ACTIONS, TEXT_EDIT, TEXT_DELETE, TEXT_LOADING } from '../constants/texts.js'
import {
  EMIT_EDIT,
  EMIT_REMOVE,
  EMIT_PAGE_CHANGE,
  EMIT_SIZE_CHANGE,
  EMIT_SORT_CHANGE,
  EMIT_SELECTION_CHANGE
} from '../constants/events.js'
import { isMobileViewport } from '../utils/storage.js'
import NirPagination from './NirPagination.vue'
import TableCell from './TableCell.vue'

const props = defineProps({
  rows: { type: Array, default: () => [] },
  columns: { type: Array, default: () => [] },
  loading: { type: Boolean, default: false },
  total: { type: Number, default: 0 },
  page: { type: Number, default: 1 },
  pageSize: { type: Number, default: UI_PAGE_SIZE }
})

defineEmits([
  EMIT_EDIT,
  EMIT_REMOVE,
  EMIT_PAGE_CHANGE,
  EMIT_SIZE_CHANGE,
  EMIT_SORT_CHANGE,
  EMIT_SELECTION_CHANGE
])

const isMobile = ref(isMobileViewport())
const actionsFixed = computed(() => (isMobile.value ? false : TABLE_FIXED_RIGHT))

function onWindowResize() {
  isMobile.value = isMobileViewport()
}

onMounted(() => window.addEventListener(WINDOW_RESIZE_EVT, onWindowResize))
onBeforeUnmount(() => window.removeEventListener(WINDOW_RESIZE_EVT, onWindowResize))

const normalizedColumns = computed(() =>
  (props.columns || []).map((c) => {
    if (c.prop === TABLE_ID_PROP) return { ...c, width: TABLE_ID_WIDTH, minWidth: TABLE_ID_WIDTH, fixed: false }
    return { ...c, width: undefined, minWidth: columnMinWidth(c.prop, c.width) }
  })
)
</script>
