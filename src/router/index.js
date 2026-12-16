import { ref } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import { getAccess } from '../api/tokens.js'
import { getTable, hasReportKind } from '../constants/tables.js'
import { TEXT_LOAD_ERROR } from '../constants/texts.js'
import { APP_BASE_URL } from '../constants/config.js'
import { UI_ROUTE_LOAD_TIMEOUT_MS } from '../constants/ui.js'
import {
  ROUTE_LOGIN,
  ROUTE_HOME,
  ROUTE_CRUD_PATTERN,
  ROUTE_REPORT_PATTERN,
  ROUTE_NOT_FOUND,
  ROUTE_CRUD_PREFIX,
  ROUTE_REPORT_PREFIX,
  ROUTE_REPORT_DEFAULT,
  ROUTE_PARAM_KEY,
  ROUTE_PARAM_KIND,
  ROUTE_META_PUBLIC
} from '../constants/routes.js'

const LoginView = () => import('../views/LoginView.vue')
const HomeView = () => import('../views/HomeView.vue')
const CrudView = () => import('../views/CrudView.vue')
const ReportView = () => import('../views/ReportView.vue')

const routes = [
  { path: ROUTE_LOGIN, component: LoginView, meta: { [ROUTE_META_PUBLIC]: true } },
  { path: ROUTE_HOME, component: HomeView },
  { path: ROUTE_CRUD_PATTERN, component: CrudView, props: (route) => ({ tableKey: route.params[ROUTE_PARAM_KEY] }) },
  { path: ROUTE_REPORT_PATTERN, component: ReportView, props: true },
  { path: ROUTE_NOT_FOUND, redirect: ROUTE_HOME }
]

const router = createRouter({
  history: createWebHistory(APP_BASE_URL),
  routes
})

export const routeReady = ref(false)
export const routeLoading = ref(false)
export const routeError = ref('')
let failedPath = ''
let pendingPath = ''
let routeLoadTimer = setTimeout(() => onRouteError(new Error('[router] route load timeout')), UI_ROUTE_LOAD_TIMEOUT_MS)

function finishRouteReady() {
  if (routeLoadTimer) {
    clearTimeout(routeLoadTimer)
    routeLoadTimer = null
  }
  routeLoading.value = false
  routeReady.value = true
}

function onRouteError(error, to) {
  console.error('[router] failed to load route', error)
  failedPath = to?.fullPath || pendingPath || router.currentRoute.value.fullPath
  routeError.value = TEXT_LOAD_ERROR
  finishRouteReady()
}

router.onError(onRouteError)
router.afterEach((to, from, failure) => {
  if (to.fullPath === pendingPath) routeLoading.value = false
  if (!failure) {
    routeError.value = ''
    pendingPath = ''
  }
})
router.isReady().then(finishRouteReady, (error) => {
  if (!routeError.value) onRouteError(error)
})

export function onRetryRoute() {
  const target = failedPath || router.currentRoute.value.fullPath
  const current = router.currentRoute.value
  const location = target === current.fullPath ? { ...router.resolve(target), force: true } : target
  router
    .push(location)
    .then((failure) => {
      if (!failure || failure.duplicated) routeError.value = ''
    })
    .catch(() => {})
}

router.beforeEach((to) => {
  pendingPath = to.fullPath
  if (routeReady.value) routeLoading.value = true
  const isPublic = to.meta && to.meta[ROUTE_META_PUBLIC]
  if (!isPublic && !getAccess()) {
    return ROUTE_LOGIN
  }
  if (to.path.startsWith(ROUTE_CRUD_PREFIX)) {
    return getTable(to.params[ROUTE_PARAM_KEY]) ? true : ROUTE_HOME
  }
  if (to.path.startsWith(ROUTE_REPORT_PREFIX)) {
    return hasReportKind(to.params[ROUTE_PARAM_KIND]) ? true : ROUTE_REPORT_DEFAULT
  }
  return true
})

export default router
