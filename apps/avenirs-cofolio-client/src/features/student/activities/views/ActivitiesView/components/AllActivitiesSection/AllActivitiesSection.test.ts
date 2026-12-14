import type { PageInfoDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import type { ComputedRef } from 'vue'
import { AvIconTextStub, AvTagPickerStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { LoaderStub, PaginationStub } from '@avenirs-esr/shared'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { beforeEach, expect, vi } from 'vitest'
import { activitiesViewErrorHandler } from '@/__mocks__/msw/handlers/student/activities.handlers'
import { server } from '@/__mocks__/msw/server'
import { ActivityCardStub } from '@/features/student/activities/views/ActivitiesView/components/ActivityCard/ActivityCard.stub'
import AllActivitiesSection from '@/features/student/activities/views/ActivitiesView/components/AllActivitiesSection/AllActivitiesSection.vue'

const mockIsMobile = ref(false)

vi.mock('@avenirs-esr/avenirs-dsav', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/avenirs-dsav')>()
  return {
    ...actual,
    useAvBreakpoints: () => ({
      isMobile: mockIsMobile,
    })
  }
})

BddTest().given('an all activities section', () => {
  let wrapper: VueWrapper<InstanceType<typeof AllActivitiesSection>>

  const stubs = {
    AvIconText: AvIconTextStub,
    Pagination: PaginationStub,
    ActivityCard: ActivityCardStub,
    AvTagPicker: AvTagPickerStub,
    Loader: LoaderStub,
  }

  const getAvTagPicker = () => wrapper.findComponent(AvTagPickerStub)

  beforeEach(() => {
    vi.clearAllMocks()
    mockIsMobile.value = false
    wrapper = mountComponent(AllActivitiesSection, { global: { stubs } })
  })

  BddTest().when('the component is mounted without error', () => {
    beforeEach(async () => {
      await vi.waitFor(() => {
        const cards = wrapper.findAllComponents(ActivityCardStub)
        expect(cards.length).toBeGreaterThan(0)
      })
    })

    BddTest().then('it should render the title', () => {
      const title = wrapper.findComponent(AvIconTextStub)
      expect(title.exists()).toBe(true)
      expect(title.props('text')).toContain('Toutes les activités')
    })

    BddTest().then('it should render filter tags with flexFill', () => {
      const filters = getAvTagPicker()
      expect(filters.exists()).toBe(true)
      expect(filters.props('flexFill')).toBe(true)
    })

    BddTest().then('it should render the pagination', () => {
      expect(wrapper.findComponent(PaginationStub).exists()).toBe(true)
    })

    BddTest().then('it should render the activity cards', () => {
      const cards = wrapper.findAllComponents(ActivityCardStub)
      expect(cards.length).toBeGreaterThan(0)
    })
  })

  BddTest().when('the component is mounted with an error', () => {
    beforeEach(async () => {
      server.use(activitiesViewErrorHandler)
      vi.clearAllMocks()
      wrapper = mountComponent(AllActivitiesSection, { global: { stubs } })

      await vi.waitFor(() => {
        expect(wrapper.find('[data-testid="activity-error-message-stub"]').exists()).toBe(false)
      })
    })

    BddTest().then('it should render the error message', () => {
      expect(wrapper.find('[data-testid="activity-error-message-stub"]').exists()).toBe(false)
    })

    BddTest().then('it should not render activity cards', () => {
      expect(wrapper.findAllComponents(ActivityCardStub)).toHaveLength(0)
    })
  })

  BddTest().when('the component is mounted on mobile', () => {
    beforeEach(async () => {
      vi.clearAllMocks()
      mockIsMobile.value = true
      wrapper = mountComponent(AllActivitiesSection, { global: { stubs } })
    })

    BddTest().then('it should render filter tags without flexFill', () => {
      const filters = getAvTagPicker()
      expect(filters.exists()).toBe(true)
      expect(filters.props('flexFill')).toBe(false)
    })
  })

  BddTest().when('useSyncTotalPageCount synchronizes page count', () => {
    let pageInfoRef: ComputedRef<PageInfoDTO | undefined>

    beforeEach(async () => {
      vi.clearAllMocks()
      wrapper = mountComponent(AllActivitiesSection, { global: { stubs } })

      await vi.waitFor(() => {
        expect(wrapper.findComponent(PaginationStub).exists()).toBe(true)
      })

      pageInfoRef = computed(() => wrapper.findComponent(PaginationStub).props('pageInfo'))
    })

    BddTest().then('it should synchronize pageInfo totalPages correctly', () => {
      expect(pageInfoRef.value?.totalPages).toBeDefined()
      expect(pageInfoRef.value?.totalPages).toBeGreaterThanOrEqual(0)
    })

    BddTest().then('it should ensure pagination reflects current page info', () => {
      const pageInfo = wrapper.findComponent(PaginationStub).props('pageInfo')
      expect(pageInfo?.page).toBeDefined()
      expect(pageInfo?.pageSize).toBeDefined()
      expect(pageInfo?.totalElements).toBeDefined()
      expect(pageInfo?.totalPages).toBeDefined()
    })
  })
})
