import type { AvRoute } from '@avenirs-esr/shared'
import { BASE_BREADCRUMBS, ROUTES } from '@/constants'

export const nationalToolRoute: AvRoute = {
  ...ROUTES.NATIONAL_TOOL,
  props: route => ({
    id: route.params.id,
  }),
  component: () => import('@/features/national-tools/views/NationalToolDetailsView/NationalToolDetailsView.vue'),
  meta: {
    breadcrumb: [...BASE_BREADCRUMBS.NATIONAL_TOOLS.BASE],
  },
}

export const nationalToolUpdateRoute: AvRoute = {
  ...ROUTES.NATIONAL_TOOL_UPDATE,
  props: route => ({
    id: route.params.id,
  }),
  component: () => import('@/features/national-tools/views/NationalToolUpdateView/NationalToolUpdateView.vue'),
  meta: {
    breadcrumb: [...BASE_BREADCRUMBS.NATIONAL_TOOLS.BASE],
  },
}

export const nationalToolsRoute: AvRoute = {
  ...ROUTES.NATIONAL_TOOLS,
  component: () => import('@/features/national-tools/views/NationalToolsView/NationalToolsView.vue'),
  meta: {
    breadcrumb: [...BASE_BREADCRUMBS.NATIONAL_TOOLS.BASE],
  },
}

export const nationalToolsRoutes = [
  nationalToolRoute,
  nationalToolUpdateRoute,
  nationalToolsRoute,
]
