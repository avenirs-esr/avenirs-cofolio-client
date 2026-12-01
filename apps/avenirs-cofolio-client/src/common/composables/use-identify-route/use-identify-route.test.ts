import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { useIdentifyRoute } from '@/common/composables/use-identify-route/use-identitfy-route'
import { ROUTES } from '@/common/constants'
import { staffAdminGroupsRoutes } from '@/features/staff/admin/routes'
import { staffStudentTrackingFeedbacksRoutes } from '@/features/staff/feedbacks/routes'
import { studentToolsKitRoutes } from '@/features/student/kit/routes'
import { studentToolsTracesRoutes } from '@/features/student/traces/routes'

const route = reactive<{ name: string }>({
  name: ROUTES.STAFF.HOME.name,
})

vi.mock('vue-router', () => ({
  useRoute: () => route,
}))

BddTest().given('a useIdentifyRoute composable', () => {
  let useIdentifyRouteResult: ReturnType<typeof useIdentifyRoute>

  beforeEach(() => {
    route.name = ROUTES.STAFF.HOME.name
    useIdentifyRouteResult = useIdentifyRoute()
  })

  BddTest().when('the composable is initialized', () => {
    BddTest().then('all expected properties should be returned', () => {
      expect(useIdentifyRouteResult).toHaveProperty('isStaffHomeRoute')
      expect(useIdentifyRouteResult).toHaveProperty('isStaffAdminLocalToolRoute')
      expect(useIdentifyRouteResult).toHaveProperty('isStaffAdminNationalToolRoute')
      expect(useIdentifyRouteResult).toHaveProperty('isStaffAdminRegionalToolRoute')
      expect(useIdentifyRouteResult).toHaveProperty('isStaffAdminUpdateLocalToolRoute')
      expect(useIdentifyRouteResult).toHaveProperty('isStaffAdminUpdateRegionalToolRoute')
      expect(useIdentifyRouteResult).toHaveProperty('isStaffAdminGroupsRoute')
      expect(useIdentifyRouteResult).toHaveProperty('isStaffStudentTrackingRoute')
      expect(useIdentifyRouteResult).toHaveProperty('isStudentToolsTracesRoute')
      expect(useIdentifyRouteResult).toHaveProperty('isStudentToolsKitRoute')
    })

    BddTest().then('all route identifiers should be computed values', () => {
      Object.values(useIdentifyRouteResult).forEach((routeIdentifier) => {
        expect(routeIdentifier).toHaveProperty('value')
      })

      expect(useIdentifyRouteResult.isStaffHomeRoute.value).toBe(true)
      expect(useIdentifyRouteResult.isStaffAdminLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminNationalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminRegionalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateRegionalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminGroupsRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffStudentTrackingRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsTracesRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsKitRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route is the staff home route', () => {
    beforeEach(() => {
      route.name = ROUTES.STAFF.HOME.name
    })

    BddTest().then('isStaffHomeRoute should be true', () => {
      expect(useIdentifyRouteResult.isStaffHomeRoute.value).toBe(true)
    })

    BddTest().then('other route identifiers should be false', () => {
      expect(useIdentifyRouteResult.isStaffAdminLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminNationalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminRegionalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateRegionalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminGroupsRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffStudentTrackingRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsTracesRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsKitRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route is a local tool route', () => {
    beforeEach(() => {
      route.name = ROUTES.STAFF.ADMIN.TOOL.LOCAL.name
    })

    BddTest().then('isStaffAdminLocalToolRoute should be true', () => {
      expect(useIdentifyRouteResult.isStaffAdminLocalToolRoute.value).toBe(true)
    })

    BddTest().then('other tool route identifiers should be false', () => {
      expect(useIdentifyRouteResult.isStaffAdminNationalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminRegionalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateRegionalToolRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route is a national tool route', () => {
    beforeEach(() => {
      route.name = ROUTES.STAFF.ADMIN.TOOL.NATIONAL.name
    })

    BddTest().then('isStaffAdminNationalToolRoute should be true', () => {
      expect(useIdentifyRouteResult.isStaffAdminNationalToolRoute.value).toBe(true)
    })

    BddTest().then('other tool route identifiers should be false', () => {
      expect(useIdentifyRouteResult.isStaffAdminLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminRegionalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateRegionalToolRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route is a regional tool route', () => {
    beforeEach(() => {
      route.name = ROUTES.STAFF.ADMIN.TOOL.REGIONAL.name
    })

    BddTest().then('isStaffAdminRegionalToolRoute should be true', () => {
      expect(useIdentifyRouteResult.isStaffAdminRegionalToolRoute.value).toBe(true)
    })

    BddTest().then('other tool route identifiers should be false', () => {
      expect(useIdentifyRouteResult.isStaffAdminLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminNationalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateRegionalToolRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route is a local tool update route', () => {
    beforeEach(() => {
      route.name = ROUTES.STAFF.ADMIN.TOOL.UPDATE.LOCAL.name
    })

    BddTest().then('isStaffAdminUpdateLocalToolRoute should be true', () => {
      expect(useIdentifyRouteResult.isStaffAdminUpdateLocalToolRoute.value).toBe(true)
    })

    BddTest().then('other tool route identifiers should be false', () => {
      expect(useIdentifyRouteResult.isStaffAdminUpdateRegionalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminNationalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminRegionalToolRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route is a regional tool update route', () => {
    beforeEach(() => {
      route.name = ROUTES.STAFF.ADMIN.TOOL.UPDATE.REGIONAL.name
    })

    BddTest().then('isStaffAdminUpdateRegionalToolRoute should be true', () => {
      expect(useIdentifyRouteResult.isStaffAdminUpdateRegionalToolRoute.value).toBe(true)
    })

    BddTest().then('other tool route identifiers should be false', () => {
      expect(useIdentifyRouteResult.isStaffAdminUpdateLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminNationalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminRegionalToolRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route belongs to staff admin groups routes', () => {
    beforeEach(() => {
      route.name = staffAdminGroupsRoutes[0].name as string
    })

    BddTest().then('isStaffAdminGroupsRoute should be true', () => {
      expect(useIdentifyRouteResult.isStaffAdminGroupsRoute.value).toBe(true)
    })

    BddTest().then('other route identifiers should be false', () => {
      expect(useIdentifyRouteResult.isStaffHomeRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffStudentTrackingRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsTracesRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsKitRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route belongs to staff student tracking routes', () => {
    beforeEach(() => {
      route.name = staffStudentTrackingFeedbacksRoutes[0].name as string
    })

    BddTest().then('isStaffStudentTrackingRoute should be true', () => {
      expect(useIdentifyRouteResult.isStaffStudentTrackingRoute.value).toBe(true)
    })

    BddTest().then('other route identifiers should be false', () => {
      expect(useIdentifyRouteResult.isStaffHomeRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminGroupsRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsTracesRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsKitRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route is a child of a student tools kit route', () => {
    beforeEach(() => {
      const parentRoute = studentToolsKitRoutes.find(
        routeItem => routeItem.children?.length,
      )

      const childRouteName = parentRoute?.children?.[0]?.name

      expect(childRouteName).toBeDefined()
      route.name = childRouteName as string
    })

    BddTest().then('isStudentToolsKitRoute should be true', () => {
      expect(useIdentifyRouteResult.isStudentToolsKitRoute.value).toBe(true)
    })
  })

  BddTest().when('the current route belongs to student traces routes', () => {
    beforeEach(() => {
      route.name = studentToolsTracesRoutes[0].name as string
    })

    BddTest().then('isStudentToolsTracesRoute should be true', () => {
      expect(useIdentifyRouteResult.isStudentToolsTracesRoute.value).toBe(true)
    })

    BddTest().then('other route identifiers should be false', () => {
      expect(useIdentifyRouteResult.isStaffHomeRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminGroupsRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffStudentTrackingRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsKitRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route belongs to student kit routes', () => {
    beforeEach(() => {
      route.name = studentToolsKitRoutes[0].name as string
    })

    BddTest().then('isStudentToolsKitRoute should be true', () => {
      expect(useIdentifyRouteResult.isStudentToolsKitRoute.value).toBe(true)
    })

    BddTest().then('other route identifiers should be false', () => {
      expect(useIdentifyRouteResult.isStaffHomeRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminGroupsRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffStudentTrackingRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsTracesRoute.value).toBe(false)
    })
  })

  BddTest().when('the current route does not belong to any identified route', () => {
    beforeEach(() => {
      route.name = 'unknown-route'
    })

    BddTest().then('all route identifiers should be false', () => {
      Object.values(useIdentifyRouteResult).forEach((routeIdentifier) => {
        expect(routeIdentifier.value).toBe(false)
      })
    })
  })

  BddTest().when('the current route changes', () => {
    BddTest().then('the route identifiers should update reactively', () => {
      route.name = ROUTES.STAFF.HOME.name
      expect(useIdentifyRouteResult.isStaffHomeRoute.value).toBe(true)

      route.name = ROUTES.STAFF.ADMIN.TOOL.LOCAL.name
      expect(useIdentifyRouteResult.isStaffHomeRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminLocalToolRoute.value).toBe(true)

      route.name = ROUTES.STAFF.ADMIN.TOOL.NATIONAL.name
      expect(useIdentifyRouteResult.isStaffAdminLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminNationalToolRoute.value).toBe(true)

      route.name = ROUTES.STAFF.ADMIN.TOOL.REGIONAL.name
      expect(useIdentifyRouteResult.isStaffAdminNationalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminRegionalToolRoute.value).toBe(true)

      route.name = ROUTES.STAFF.ADMIN.TOOL.UPDATE.LOCAL.name
      expect(useIdentifyRouteResult.isStaffAdminRegionalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateLocalToolRoute.value).toBe(true)

      route.name = ROUTES.STAFF.ADMIN.TOOL.UPDATE.REGIONAL.name
      expect(useIdentifyRouteResult.isStaffAdminUpdateLocalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminUpdateRegionalToolRoute.value).toBe(true)

      route.name = staffAdminGroupsRoutes[0].name as string
      expect(useIdentifyRouteResult.isStaffAdminUpdateRegionalToolRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffAdminGroupsRoute.value).toBe(true)

      route.name = staffStudentTrackingFeedbacksRoutes[0].name as string
      expect(useIdentifyRouteResult.isStaffAdminGroupsRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStaffStudentTrackingRoute.value).toBe(true)

      route.name = studentToolsKitRoutes[0].name as string
      expect(useIdentifyRouteResult.isStaffStudentTrackingRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsKitRoute.value).toBe(true)

      route.name = studentToolsTracesRoutes[0].name as string
      expect(useIdentifyRouteResult.isStudentToolsKitRoute.value).toBe(false)
      expect(useIdentifyRouteResult.isStudentToolsTracesRoute.value).toBe(true)

      route.name = 'unknown-route'

      Object.values(useIdentifyRouteResult).forEach((routeIdentifier) => {
        expect(routeIdentifier.value).toBe(false)
      })
    })
  })
})
