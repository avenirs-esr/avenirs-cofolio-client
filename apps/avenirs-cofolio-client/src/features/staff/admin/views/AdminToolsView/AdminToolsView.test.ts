import type { VueWrapper } from '@vue/test-utils'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import {
  ManageToolsDropdownStub,
  PageTitleStub,
  ToolTabsStub,
} from '@avenirs-esr/shared'
import { accessHandlers } from '@avenirs-esr/shared/mocks/msw/access'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { beforeEach, expect, vi } from 'vitest'
import { getStaffScopeErrorHandler } from '@/__mocks__/msw/handlers/staffs/staff-scope.handlers'
import { server } from '@/__mocks__/msw/server'
import { ROUTES } from '@/common/constants'
import AdminToolsView from '@/features/staff/admin/views/AdminToolsView/AdminToolsView.vue'

const INFORMATION_TOOLTIP = 'Vous ne pouvez pas gérer les outils nationaux depuis cette interface'
const ADD_DISABLED_TOOLTIP = 'Aucun établissement affilié trouvé. Vous ne pouvez pas ajouter d\'outil régional ou local sans établissement affilié.'

BddTest().given('an admin tools view', () => {
  let wrapper: VueWrapper<InstanceType<typeof AdminToolsView>>

  const stubs = {
    PageTitle: PageTitleStub,
    ToolTabs: ToolTabsStub,
    ManageToolsDropdown: ManageToolsDropdownStub,
  }

  const mountView = () => {
    wrapper = mountComponent(AdminToolsView, {
      global: { stubs },
    })
  }

  const getPageTitle = () => wrapper.findComponent(PageTitleStub)
  const getToolTabs = () => wrapper.findComponent(ToolTabsStub)
  const getManageToolsDropdown = () => wrapper.findComponent(ManageToolsDropdownStub)

  const waitForInstitutions = async () => {
    await vi.waitFor(() => {
      expect(getManageToolsDropdown().props('addInteractiveProps')).toMatchObject({
        disabled: false,
      })
    })
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the view is mounted with available institutions', () => {
    beforeEach(async () => {
      server.use(...accessHandlers)
      mountView()
      await waitForInstitutions()
    })

    BddTest().then('it should render the page title', () => {
      expect(getPageTitle().exists()).toBe(true)
    })

    BddTest().then('it should render the tool tabs', () => {
      expect(getToolTabs().exists()).toBe(true)
    })

    BddTest().then('it should render the manage tools dropdown', () => {
      expect(getManageToolsDropdown().exists()).toBe(true)
    })

    BddTest().then('it should pass the page title to PageTitle', () => {
      expect(getPageTitle().props('title')).toBeTruthy()
    })

    BddTest().then('it should pass the information tooltip to PageTitle', () => {
      expect(getPageTitle().props('informationTooltip')).toBe(INFORMATION_TOOLTIP)
    })

    BddTest().then('it should pass the national tools route name to ToolTabs', () => {
      expect(getToolTabs().props('nationalBaseRouteName')).toBe(
        ROUTES.STAFF.ADMIN.TOOL.NATIONAL.name,
      )
    })

    BddTest().then('it should pass the regional tools route name to ToolTabs', () => {
      expect(getToolTabs().props('regionalBaseRouteName')).toBe(
        ROUTES.STAFF.ADMIN.TOOL.REGIONAL.name,
      )
    })

    BddTest().then('it should pass the local tools route name to ToolTabs', () => {
      expect(getToolTabs().props('localBaseRouteName')).toBe(
        ROUTES.STAFF.ADMIN.TOOL.LOCAL.name,
      )
    })

    BddTest().then('it should enable adding tools when institutions are available', () => {
      expect(getManageToolsDropdown().props('addInteractiveProps')).toMatchObject({
        disabled: false,
        disabledTooltip: ADD_DISABLED_TOOLTIP,
      })
    })
  })

  BddTest().when('no institution is available', () => {
    beforeEach(async () => {
      server.use(getStaffScopeErrorHandler)
      mountView()

      await vi.waitFor(() => {
        expect(getManageToolsDropdown().props('addInteractiveProps')).toMatchObject({
          disabled: true,
        })
      })
    })

    BddTest().then('it should disable adding tools', () => {
      expect(getManageToolsDropdown().props('addInteractiveProps')).toMatchObject({
        disabled: true,
        disabledTooltip: ADD_DISABLED_TOOLTIP,
      })
    })
  })
})
