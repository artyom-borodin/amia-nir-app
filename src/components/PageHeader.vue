<template>
  <div class="nir-page-header">
    <div class="nir-page-titles">
      <div v-if="group" class="nir-breadcrumbs">
        <router-link :to="ROUTE_HOME" class="nir-breadcrumb-link">{{ TEXT_HOME }}</router-link>
        <span class="nir-breadcrumb-sep">/</span>
        <span class="nir-breadcrumb-group">{{ group }}</span>
      </div>
      <h2 class="nir-crud-title">{{ title }}</h2>
    </div>
  </div>
</template>

<script setup>
import { ROUTE_HOME } from '../constants/routes.js'
import { TEXT_HOME } from '../constants/texts.js'

defineProps({
  group: { type: String, default: '' },
  title: { type: String, default: '' }
})
</script>
