<template>
  <div v-if="!routeReady" class="nir-app-loading">
    <LoadingState />
  </div>
  <el-container v-else class="nir-layout">
    <el-aside
      v-if="showShell"
      class="nir-aside"
      :class="{ 'is-collapsed': collapsed, 'is-dragging': dragResizer }"
      :aria-hidden="collapsed"
    >
      <div class="nir-aside-head">
        <span class="nir-aside-label">{{ TEXT_MENU }}</span>
        <el-button class="nir-aside-toggle" text :title="TEXT_COLLAPSE_MENU" @click="onCollapse">
          <el-icon><Fold /></el-icon>
        </el-button>
      </div>

      <div class="nir-menu-scroll">
        <el-menu :default-active="activeMenu" :default-openeds="MENU_OPENED_DEFAULT" router class="nir-nav-menu">
          <el-menu-item :index="ROUTE_HOME">
            <el-icon><HomeFilled /></el-icon>
            <span>{{ TEXT_HOME }}</span>
          </el-menu-item>

          <el-sub-menu v-for="section in TABLE_SECTIONS" :key="section.key" :index="section.key">
            <template #title>
              <el-icon><component :is="NAV_GROUP_ICONS[section.key]" /></el-icon>
              <span>{{ section.title }}</span>
            </template>
            <el-menu-item
              v-for="t in section.tables"
              :key="t.key"
              :index="crudPath(t.key)"
              :title="t.title"
              class="nir-ellipsis"
            >
              <el-icon><component :is="getTableIcon(t.key)" /></el-icon>
              <span class="nir-ellipsis">{{ t.title }}</span>
            </el-menu-item>
          </el-sub-menu>

          <el-sub-menu :index="MENU_GROUP_REPORTS">
            <template #title>
              <el-icon><component :is="NAV_GROUP_ICONS[MENU_GROUP_REPORTS]" /></el-icon>
              <span>{{ TEXT_REPORTS }}</span>
            </template>
            <el-menu-item
              v-for="r in REPORT_KINDS"
              :key="r.value"
              :index="reportPath(r.value)"
              :title="r.label"
              class="nir-ellipsis"
            >
              <el-icon><component :is="getReportIcon(r.value)" /></el-icon>
              <span class="nir-ellipsis">{{ r.label }}</span>
            </el-menu-item>
          </el-sub-menu>

        </el-menu>
      </div>

      <div v-if="showShell" class="nir-aside-foot">
        <div class="nir-user-chip">
          <div class="nir-user-avatar">
            <el-icon><UserFilled /></el-icon>
          </div>
          <div class="nir-user-meta nir-ellipsis">
            <div class="nir-user-name nir-ellipsis">{{ username }}</div>
          </div>
        </div>
        <el-button class="nir-logout-btn" text :title="TEXT_LOGOUT" :loading="loggingOut" @click="onLogout">
          <el-icon><SwitchButton /></el-icon>
          <span>{{ TEXT_LOGOUT }}</span>
        </el-button>
      </div>

      <DragResizer
        :active="hoverResizer || dragResizer"
        :title="TEXT_RESIZE_HINT"
        @resize-start="onResizeStart"
        @resize-reset="onResizeReset"
        @resize-hover="(v) => (hoverResizer = v)"
      />
    </el-aside>

    <el-container direction="vertical" class="nir-content">
      <div v-if="showShell && collapsed" class="nir-toolbar-top">
        <el-button :title="TEXT_SHOW_MENU" @click="onExpand">
          <el-icon><Expand /></el-icon>
          <span>{{ TEXT_MENU }}</span>
        </el-button>
      </div>
      <el-main v-loading="routeLoading" :element-loading-text="TEXT_LOADING" class="nir-main">
        <div v-if="routeError" class="nir-route-error">
          <ErrorAlert :message="routeError" />
          <el-button :type="BTN_PRIMARY" @click="onRetryRoute">{{ TEXT_RETRY }}</el-button>
        </div>
        <router-view v-show="!routeError" />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  Fold,
  Expand,
  HomeFilled,
  UserFilled,
  SwitchButton
} from '@element-plus/icons-vue'
import { useAuthStore } from './stores/auth.js'
import { TABLE_SECTIONS, REPORT_KINDS, MENU_GROUP_REPORTS } from './constants/tables.js'
import { ROUTE_LOGIN, ROUTE_HOME, crudPath, reportPath } from './constants/routes.js'
import { BTN_PRIMARY, MENU_OPENED_DEFAULT } from './constants/ui.js'
import { NAV_GROUP_ICONS, getTableIcon, getReportIcon } from './constants/icons.js'
import { useSidebarResize } from './composables/useSidebarResize.js'
import { usePending } from './composables/usePending.js'
import { routeReady, routeLoading, routeError, onRetryRoute } from './router/index.js'
import {
  TEXT_COLLAPSE_MENU,
  TEXT_SHOW_MENU,
  TEXT_HOME,
  TEXT_REPORTS,
  TEXT_MENU,
  TEXT_LOGOUT,
  TEXT_RESIZE_HINT,
  TEXT_RETRY,
  TEXT_LOADING
} from './constants/texts.js'
import LoadingState from './components/LoadingState.vue'
import ErrorAlert from './components/ErrorAlert.vue'
import DragResizer from './components/DragResizer.vue'

const { collapsed, hoverResizer, dragResizer, onCollapse, onExpand, onResizeStart, onResizeReset } =
  useSidebarResize()

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()

const { pending: loggingOut, run: runLogout } = usePending()

const isAuth = computed(() => auth.isAuth)
const showShell = computed(() => isAuth.value || loggingOut.value)
const username = computed(() => auth.username)
const activeMenu = computed(() => route.path)

async function onLogout() {
  await runLogout(async () => {
    auth.logout()
    await router.push(ROUTE_LOGIN).catch(() => {})
  })
}
</script>
