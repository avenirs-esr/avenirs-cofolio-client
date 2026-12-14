import type { AvRoute } from '@avenirs-esr/shared'
import { BASE_BREADCRUMBS, ROUTES } from '@/constants'

export const primaryInstitutionsRoute: AvRoute = {
  ...ROUTES.PRIMARY_INSTITUTIONS,
  component: () => import('@/features/primary-institutions/views/PrimaryInstitutionsView/PrimaryInstitutionsView.vue'),
  meta: {
    breadcrumb: [...BASE_BREADCRUMBS.PRIMARY_INSTITUTIONS.BASE],
  },
}

export const primaryInstitutionsRoutes = [
  primaryInstitutionsRoute,
]
