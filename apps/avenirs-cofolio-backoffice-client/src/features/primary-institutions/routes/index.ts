import type { AvRoute } from '@avenirs-esr/shared'
import { BASE_BREADCRUMBS, ROUTES } from '@/constants'

export const primaryInstitutionDetailsRoute: AvRoute = {
  ...ROUTES.PRIMARY_INSTITUTION_DETAILS,
  props: route => ({
    id: route.params.id,
  }),
  component: () => import('@/features/primary-institutions/views/PrimaryInstitutionDetailsView/PrimaryInstitutionDetailsView.vue'),
  meta: {
    breadcrumb: [...BASE_BREADCRUMBS.PRIMARY_INSTITUTIONS.BASE],
  },
}

export const primaryInstitutionUpdateRoute: AvRoute = {
  ...ROUTES.PRIMARY_INSTITUTION_UPDATE,
  props: route => ({
    id: route.params.id,
  }),
  component: () => import('@/features/primary-institutions/views/PrimaryInstitutionUpdateView/PrimaryInstitutionUpdateView.vue'),
  meta: {
    breadcrumb: [...BASE_BREADCRUMBS.PRIMARY_INSTITUTIONS.BASE],
  },
}

export const primaryInstitutionsRoute: AvRoute = {
  ...ROUTES.PRIMARY_INSTITUTIONS,
  component: () => import('@/features/primary-institutions/views/PrimaryInstitutionsView/PrimaryInstitutionsView.vue'),
  meta: {
    breadcrumb: [...BASE_BREADCRUMBS.PRIMARY_INSTITUTIONS.BASE],
  },
}

export const primaryInstitutionsRoutes = [
  primaryInstitutionDetailsRoute,
  primaryInstitutionUpdateRoute,
  primaryInstitutionsRoute,
]
