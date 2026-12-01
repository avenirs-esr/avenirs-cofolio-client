import type { VueWrapper } from '@vue/test-utils'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import {
  ToolUpdateContainerStub,
  UpdateInProgressBadgeStub,
  UpdatePageTitleStub,
} from '@avenirs-esr/shared'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { afterEach, expect, vi } from 'vitest'
import { ROUTES } from '@/common/constants/route-names'
import AdminToolUpdateView from '@/features/staff/admin/views/AdminToolUpdateView/AdminToolUpdateView.vue'

const {
  navigateToStaffAdminLocalToolMock,
  navigateToStaffAdminRegionalToolMock,
} = vi.hoisted(() => ({
  navigateToStaffAdminLocalToolMock: vi.fn(),
  navigateToStaffAdminRegionalToolMock: vi.fn(),
}))

const route = reactive<{ name: string }>({
  name: ROUTES.STAFF.HOME.name,
})

vi.mock('vue-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue-router')>()

  return {
    ...actual,
    useRoute: () => route,
  }
})

vi.mock('@/common/composables', () => ({
  useNavigation: () => ({
    navigateToStaffAdminLocalTool: navigateToStaffAdminLocalToolMock,
    navigateToStaffAdminRegionalTool: navigateToStaffAdminRegionalToolMock,
  }),
}))

BddTest().given('an admin tool update view', () => {
  let wrapper: VueWrapper<InstanceType<typeof AdminToolUpdateView>>

  const stubs = {
    UpdatePageTitle: UpdatePageTitleStub,
    UpdateInProgressBadge: UpdateInProgressBadgeStub,
    ToolUpdateContainer: ToolUpdateContainerStub,
  }

  const getPageTitle = () => wrapper.findComponent(UpdatePageTitleStub)
  const getToolUpdateContainer = () => wrapper.findComponent(ToolUpdateContainerStub)

  const mountWith = async (
    id: string,
    routeName: string = ROUTES.STAFF.ADMIN.TOOL.UPDATE.LOCAL.name,
  ) => {
    route.name = routeName

    wrapper = mountComponent(AdminToolUpdateView, {
      props: { id },
      global: { stubs },
    })

    await vi.waitFor(() => {
      expect(getToolUpdateContainer().props('tool')).toBeDefined()
    })
  }

  afterEach(() => {
    wrapper?.unmount()
    vi.clearAllMocks()
  })

  BddTest().when('the local tool has loaded', () => {
    beforeEach(async () => {
      await mountWith('LOCAL_ID')
    })

    BddTest().then('it should render the tool name as the page title', () => {
      const tool = getToolUpdateContainer().props('tool')

      expect(tool).toBeDefined()
      expect(getPageTitle().props('title')).toBe(tool!.name)
    })

    BddTest().then('it should render the tool details and the update breadcrumb', () => {
      const tool = getToolUpdateContainer().props('tool')

      expect(tool).toBeDefined()
      expect(getPageTitle().props('trailingLinks')).toStrictEqual([
        {
          text: tool!.name,
          to: {
            name: ROUTES.STAFF.ADMIN.TOOL.LOCAL.name,
            params: { id: 'LOCAL_ID' },
          },
        },
        { text: 'Modifier' },
      ])
    })

    BddTest().then('it should render the update in progress badge', () => {
      expect(wrapper.findComponent(UpdateInProgressBadgeStub).exists()).toBe(true)
    })

    BddTest().then('it should render the tool update container with the loaded tool', () => {
      expect(getToolUpdateContainer().props('tool')).toMatchObject({
        name: expect.any(String),
      })
      expect(getToolUpdateContainer().props('error')).toBeNull()
      expect(getToolUpdateContainer().props('isFetching')).toBe(false)
    })

    BddTest().when('the update is cancelled', () => {
      BddTest().then('it should navigate back to the local tool details', () => {
        getToolUpdateContainer().vm.$emit('cancel')

        expect(navigateToStaffAdminLocalToolMock)
          .toHaveBeenCalledExactlyOnceWith({ id: 'LOCAL_ID' })
        expect(navigateToStaffAdminRegionalToolMock).not.toHaveBeenCalled()
      })
    })

    BddTest().when('the tool is updated', () => {
      BddTest().then('it should navigate back to the local tool details', () => {
        getToolUpdateContainer().vm.$emit('updated')

        expect(navigateToStaffAdminLocalToolMock)
          .toHaveBeenCalledExactlyOnceWith({ id: 'LOCAL_ID' })
        expect(navigateToStaffAdminRegionalToolMock).not.toHaveBeenCalled()
      })
    })
  })

  BddTest().when('the regional tool has loaded', () => {
    beforeEach(async () => {
      await mountWith(
        'REGIONAL_ID',
        ROUTES.STAFF.ADMIN.TOOL.UPDATE.REGIONAL.name,
      )
    })

    BddTest().then('it should render the regional tool breadcrumb', () => {
      const tool = getToolUpdateContainer().props('tool')

      expect(tool).toBeDefined()
      expect(getPageTitle().props('trailingLinks')).toStrictEqual([
        {
          text: tool!.name,
          to: {
            name: ROUTES.STAFF.ADMIN.TOOL.REGIONAL.name,
            params: { id: 'REGIONAL_ID' },
          },
        },
        { text: 'Modifier' },
      ])
    })

    BddTest().when('the update is cancelled', () => {
      BddTest().then('it should navigate back to the regional tool details', () => {
        getToolUpdateContainer().vm.$emit('cancel')

        expect(navigateToStaffAdminRegionalToolMock)
          .toHaveBeenCalledExactlyOnceWith({ id: 'REGIONAL_ID' })
        expect(navigateToStaffAdminLocalToolMock).not.toHaveBeenCalled()
      })
    })

    BddTest().when('the tool is updated', () => {
      BddTest().then('it should navigate back to the regional tool details', () => {
        getToolUpdateContainer().vm.$emit('updated')

        expect(navigateToStaffAdminRegionalToolMock)
          .toHaveBeenCalledExactlyOnceWith({ id: 'REGIONAL_ID' })
        expect(navigateToStaffAdminLocalToolMock).not.toHaveBeenCalled()
      })
    })
  })
})
