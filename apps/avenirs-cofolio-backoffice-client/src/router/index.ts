import { createRouter, createWebHistory } from 'vue-router'
import { ROUTES } from '@/constants'
import { globalAlertRoutes } from '@/features/global-alert/routes'
import { nationalToolsRoutes } from '@/features/national-tools/routes'
import { primaryInstitutionsRoutes } from '@/features/primary-institutions/routes'
import { termsOfServiceRoutes } from '@/features/terms-of-service/routes'
import { getPageTitle, scrollBehavior } from '@/router/router.utils'

const routes = [
  ...globalAlertRoutes,
  ...termsOfServiceRoutes,
  ...nationalToolsRoutes,
  ...primaryInstitutionsRoutes,
  {
    ...ROUTES.FORBIDDEN,
    component: () => import('@/views/ForbiddenView/ForbiddenView.vue'),
  },
  {
    ...ROUTES.HOME,
    component: { render: () => null },
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/views/NotFoundView/NotFoundView.vue'),
    props: {
      titleKey: 'global.views.NotFoundView.pageNotFound.title',
      descriptionKey: 'global.views.NotFoundView.pageNotFound.description'
    },
  },
]

const router = createRouter({
  history: createWebHistory(import.meta.env?.BASE_URL || ''),
  routes,
  scrollBehavior
})

router.beforeEach(async (to) => { // Cf. https://github.com/vueuse/head pour des transformations avancées de Head
  document.title = getPageTitle(to.meta.title as string | null | undefined)
})

export default router
