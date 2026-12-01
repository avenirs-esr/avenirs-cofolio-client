import type { AvRoute } from '@avenirs-esr/shared'
import { useRoute } from 'vue-router'
import { ROUTES } from '@/common/constants'
import { staffAdminGroupsRoutes } from '@/features/staff/admin/routes'
import { staffStudentTrackingFeedbacksRoutes } from '@/features/staff/feedbacks/routes'
import { studentToolsKitRoutes } from '@/features/student/kit/routes'
import { studentToolsTracesRoutes } from '@/features/student/traces/routes'

/**
 * Identifies if the current route belongs to some route of interest.
 * @returns An object containing boolean computed properties for each route of interest.
 */
export function useIdentifyRoute () {
  const route = useRoute()

  function isRouteInRoutes (routes: AvRoute[]) {
    return routes.some(
      routeItem => routeItem.name === route.name
        || routeItem.children?.some(child => child.name === route.name)
    )
  }

  const isStaffHomeRoute = computed(() => route.name === ROUTES.STAFF.HOME.name)

  const isStaffAdminLocalToolRoute = computed(() => route.name === ROUTES.STAFF.ADMIN.TOOL.LOCAL.name)
  const isStaffAdminNationalToolRoute = computed(() => route.name === ROUTES.STAFF.ADMIN.TOOL.NATIONAL.name)
  const isStaffAdminRegionalToolRoute = computed(() => route.name === ROUTES.STAFF.ADMIN.TOOL.REGIONAL.name)
  const isStaffAdminUpdateLocalToolRoute = computed(() => route.name === ROUTES.STAFF.ADMIN.TOOL.UPDATE.LOCAL.name)
  const isStaffAdminUpdateRegionalToolRoute = computed(() => route.name === ROUTES.STAFF.ADMIN.TOOL.UPDATE.REGIONAL.name)

  const isStaffAdminGroupsRoute = computed(() => isRouteInRoutes(staffAdminGroupsRoutes))

  const isStaffStudentTrackingRoute = computed(() => isRouteInRoutes(staffStudentTrackingFeedbacksRoutes))

  const isStudentToolsTracesRoute = computed(() => isRouteInRoutes(studentToolsTracesRoutes))

  const isStudentToolsKitRoute = computed(() => isRouteInRoutes(studentToolsKitRoutes))

  return {
    isStaffHomeRoute,
    isStaffAdminLocalToolRoute,
    isStaffAdminNationalToolRoute,
    isStaffAdminRegionalToolRoute,
    isStaffAdminUpdateLocalToolRoute,
    isStaffAdminUpdateRegionalToolRoute,
    isStaffAdminGroupsRoute,
    isStaffStudentTrackingRoute,
    isStudentToolsTracesRoute,
    isStudentToolsKitRoute,
  }
}
