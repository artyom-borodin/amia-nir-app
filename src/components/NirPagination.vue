<template>
  <div :class="footerClass">
    <el-pagination
      :current-page="page"
      :page-size="pageSize"
      :page-sizes="PAGE_SIZES"
      :total="total"
      :pager-count="PAGER_COUNT"
      background
      :layout="PAGINATION_LAYOUT"
      @current-change="$emit(EMIT_PAGE_CHANGE, $event)"
      @size-change="$emit(EMIT_SIZE_CHANGE, $event)"
    />
  </div>
</template>

<script setup>
import { PAGE_SIZES, PAGER_COUNT, PAGINATION_LAYOUT, REPORT_FOOTER_CLASS } from '../constants/ui.js'
import { EMIT_PAGE_CHANGE, EMIT_SIZE_CHANGE } from '../constants/events.js'

defineProps({
  page: { type: Number, required: true },
  pageSize: { type: Number, required: true },
  total: { type: Number, required: true },
  footerClass: { type: String, default: REPORT_FOOTER_CLASS }
})

defineEmits([EMIT_PAGE_CHANGE, EMIT_SIZE_CHANGE])
</script>
