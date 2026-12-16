<template>
  <div class="nir-loading-state" role="status">
    <el-icon class="is-loading nir-loading-icon"><Loading /></el-icon>
    <div class="nir-loading-text">{{ TEXT_LOADING }}</div>
  </div>
</template>

<script setup>
import { Loading } from '@element-plus/icons-vue'
import { TEXT_LOADING } from '../constants/texts.js'
</script>
