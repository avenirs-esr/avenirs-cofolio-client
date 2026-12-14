import type { AvTableColumn } from '@avenirs-esr/avenirs-dsav'
import type { FeedbackStaffListItemDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import type { UsePaginatedStaffFeedbacksParams, UsePaginatedStaffFeedbacksResult } from '@/features/staff/feedbacks/composables/use-paginated-staff-feedbacks/use-paginated-staff-feedbacks'
import { PageSizes } from '@avenirs-esr/avenirs-dsav'
import { AvTableStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { BaseApiException, PaginationStub, QuerySuspenseStub } from '@avenirs-esr/shared'
import { EFeedbackStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { RouterLinkStub } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { nextTick } from 'vue'
import { createMockedPagedResponseFeedbackStaffListItemDTO } from '@/__mocks__/fixtures/staffs/feedbacks.fixtures'
import { FeedbackIterationBadgeStub } from '@/features/staff/feedbacks/components/badges/FeedbackIterationBadge/FeedbackIterationBadge.stub'
import { FeedbackStatusBadgeStub } from '@/features/staff/feedbacks/components/badges/FeedbackStatusBadge/FeedbackStatusBadge.stub'
import { FeedbackCardStub } from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/FeedbackCard/FeedbackCard.stub'
import FeedbacksTable from '@/features/staff/feedbacks/views/FeedbacksView/components/FeedbacksTable/FeedbacksTable.vue'

const mockError = new BaseApiException('error')

const mockFormatLastModified = vi.fn((value: string) => `formatted-${value}`)
const mockFormatTranslatedDateTime = vi.fn((value: string) => `translated-${value}`)

vi.mock('@avenirs-esr/shared', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/shared')>()

  return {
    ...actual,
    useDateUtils: () => ({
      formatLastModified: mockFormatLastModified,
      formatTranslatedDateTime: mockFormatTranslatedDateTime,
    }),
  }
})

const mockisBelowLg = ref(false)

vi.mock('@avenirs-esr/avenirs-dsav', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/avenirs-dsav')>()

  return {
    ...actual,
    useAvBreakpoints: () => ({ isBelowLg: mockisBelowLg }),
  }
})

const mockUsePaginatedStaffFeedbacksParams: UsePaginatedStaffFeedbacksParams = {
  currentPageRef: ref(0),
  pageSizeRef: ref(PageSizes.TWELVE),
  fetchFn: vi.fn(),
}

const mockData = createMockedPagedResponseFeedbackStaffListItemDTO(PageSizes.TWELVE, 3, 0)

const defaultPaginatedResult: UsePaginatedStaffFeedbacksResult = {
  feedbacks: computed(() => mockData.data),
  pageInfo: computed(() => mockData.page),
  isFetching: ref(false),
  error: ref(null),
  pageSizeSelected: computed(() => mockData.page.pageSize),
  onUpdateCurrentPage: vi.fn(),
  onUpdatePageSize: vi.fn(),
}

vi.mock('@/features/staff/feedbacks/composables/use-paginated-staff-feedbacks/use-paginated-staff-feedbacks', () => ({
  usePaginatedStaffFeedbacks: vi.fn(),
}))

const { usePaginatedStaffFeedbacks: mockedUsePaginatedStaffFeedbacks } = await import('@/features/staff/feedbacks/composables/use-paginated-staff-feedbacks/use-paginated-staff-feedbacks')
const mockUsePaginatedStaffFeedbacks = vi.mocked(mockedUsePaginatedStaffFeedbacks)

BddTest().given('a FeedbacksTable component', () => {
  let wrapper: VueWrapper<InstanceType<typeof FeedbacksTable>>

  const stubs = {
    RouterLink: RouterLinkStub,
    FeedbackCard: FeedbackCardStub,
    FeedbackStatusBadge: FeedbackStatusBadgeStub,
    FeedbackIterationBadge: FeedbackIterationBadgeStub,
    AvTable: AvTableStub,
    Pagination: PaginationStub,
    QuerySuspense: QuerySuspenseStub,
  }

  const mountDefault = async ({ props = {}, isBelowLg = false, paginatedResult = defaultPaginatedResult }: {
    props?: Record<string, unknown>
    isBelowLg?: boolean
    paginatedResult?: typeof defaultPaginatedResult
  } = {}) => {
    vi.clearAllMocks()
    mockisBelowLg.value = isBelowLg
    mockUsePaginatedStaffFeedbacks.mockReturnValue(paginatedResult)

    wrapper = mountComponent(FeedbacksTable, {
      props: {
        emptyStateMessage: 'Aucun feedback',
        usePaginatedStaffFeedbacksParams: mockUsePaginatedStaffFeedbacksParams,
        ...props,
      },
      global: { stubs },
    })

    await nextTick()
  }

  beforeEach(async () => {
    await mountDefault()
  })

  BddTest().when('the component is mounted in desktop view', () => {
    BddTest().then('it should display the title', () => {
      expect(wrapper.find('[data-testid="feedbacks-table-title"]').text()).toBe('Toutes mes demandes de feedback')
    })

    BddTest().then('it should render the pagination', () => {
      const pagination = wrapper.findComponent(PaginationStub)

      expect(pagination.exists()).toBe(true)
      expect(pagination.props('pageInfo')).toBe(defaultPaginatedResult.pageInfo.value)
      expect(pagination.props('pageSizeSelected')).toBe(defaultPaginatedResult.pageSizeSelected.value)
    })

    BddTest().then('it should render the table', () => {
      expect(wrapper.findComponent(AvTableStub).exists()).toBe(true)
    })

    BddTest().then('it should render QuerySuspense', () => {
      expect(wrapper.findComponent(QuerySuspenseStub).exists()).toBe(true)
    })

    BddTest().then('it should not pass the empty state to QuerySuspense', () => {
      const querySuspense = wrapper.findComponent(QuerySuspenseStub)

      expect(querySuspense.props('isEmpty')).toBe(false)
      expect(querySuspense.props('emptyStateMessage')).toBe('Aucun feedback')
    })

    BddTest().then('it should render the expected columns', () => {
      const table = wrapper.findComponent(AvTableStub)
      const columns = table.props('columns') as AvTableColumn<FeedbackStaffListItemDTO & { access?: string }>[]

      expect(columns.map(column => column.key)).toEqual([
        'student',
        'activity',
        'createdAt',
        'status',
        'iteration',
        'updatedAt',
      ])
    })
  })

  BddTest().when('withActivity is false', () => {
    beforeEach(async () => {
      await mountDefault({ props: { withActivity: false } })
    })

    BddTest().then('it should not render the activity column', () => {
      const columns = wrapper.findComponent(AvTableStub).props('columns') as AvTableColumn<FeedbackStaffListItemDTO & { access?: string }>[]
      expect(columns.map(c => c.key)).not.toContain('activity')
    })
  })

  BddTest().when('the component is mounted in mobile view', () => {
    beforeEach(async () => {
      await mountDefault({ isBelowLg: true })
    })

    BddTest().then('it should render one FeedbackCard per row', () => {
      expect(wrapper.findAllComponents(FeedbackCardStub)).toHaveLength(mockData.data.length)
    })

    BddTest().then('it should not render the table', () => {
      expect(wrapper.findComponent(AvTableStub).exists()).toBe(false)
    })
  })

  BddTest().when('the component receives no feedbacks', () => {
    beforeEach(async () => {
      await mountDefault({
        paginatedResult: {
          ...defaultPaginatedResult,
          feedbacks: computed(() => []),
          pageInfo: computed(() => undefined),
        },
      })
    })

    BddTest().then('it should pass the empty state to QuerySuspense', () => {
      const querySuspense = wrapper.findComponent(QuerySuspenseStub)

      expect(querySuspense.props('isEmpty')).toBe(true)
      expect(querySuspense.props('emptyStateMessage')).toBe('Aucun feedback')
    })

    BddTest().then('it should not render Pagination', () => {
      expect(wrapper.findComponent(PaginationStub).exists()).toBe(false)
    })
  })

  BddTest().when('the component receives an error', () => {
    beforeEach(async () => {
      await mountDefault({
        paginatedResult: {
          ...defaultPaginatedResult,
          error: ref(mockError),
        },
      })
    })

    BddTest().then('it should pass the error to QuerySuspense', () => {
      const querySuspense = wrapper.findComponent(QuerySuspenseStub)

      expect(querySuspense.props('error')).toBe(mockError)
      expect(querySuspense.props('emptyStateMessage')).toBe('Aucun feedback')
      expect(querySuspense.props('isLoading')).toBe(false)
      expect(querySuspense.props('isEmpty')).toBe(false)
    })
  })

  BddTest().when('all feedbacks are submitted and the selected status is ALL', () => {
    beforeEach(async () => {
      await mountDefault({ props: { areAllFeedbacksSubmitted: true } })
    })

    BddTest().then('it should pass the all feedbacks submitted empty state to QuerySuspense', () => {
      const querySuspense = wrapper.findComponent(QuerySuspenseStub)

      expect(querySuspense.props('isEmpty')).toBe(true)
      expect(querySuspense.props('emptyStateMessage')).toBe('Vous n\'avez aucune demande de feedback à traiter pour le moment')
    })
  })

  BddTest().when('all feedbacks are submitted and a specific status is selected', () => {
    beforeEach(async () => {
      await mountDefault({ props: { areAllFeedbacksSubmitted: true, selectedStatus: EFeedbackStatus.SUBMITTED } })
    })

    BddTest().then('it should not pass the all feedbacks submitted empty state to QuerySuspense', () => {
      const querySuspense = wrapper.findComponent(QuerySuspenseStub)

      expect(querySuspense.props('isEmpty')).toBe(false)
      expect(querySuspense.props('emptyStateMessage')).toBe('Aucun feedback')
    })

    BddTest().then('it should render the table', () => {
      expect(wrapper.findComponent(AvTableStub).exists()).toBe(true)
    })
  })
})
