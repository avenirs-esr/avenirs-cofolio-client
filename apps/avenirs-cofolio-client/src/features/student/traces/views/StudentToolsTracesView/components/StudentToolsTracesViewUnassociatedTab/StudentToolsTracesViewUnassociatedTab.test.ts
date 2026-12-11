import type { PagedResponseTraceViewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import { PageSizes } from '@avenirs-esr/avenirs-dsav'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { PaginationStub } from '@avenirs-esr/shared'
import { ETraceAuthorType } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { createUsePaginationMock } from 'tests/mocks/mockUsePagination'
import { createUseTraceFiltersMock } from 'tests/mocks/mockUseTraceFilters'
import { beforeEach, expect, vi } from 'vitest'
import { createTracesViewHandler } from '@/__mocks__/msw/handlers/student/traces.handlers'
import { server } from '@/__mocks__/msw/server'
import StudentToolsTracesViewUnassociatedTab from '@/features/student/traces/views/StudentToolsTracesView/components/StudentToolsTracesViewUnassociatedTab/StudentToolsTracesViewUnassociatedTab.vue'
import { TraceFilterContainerStub } from '@/features/student/traces/views/StudentToolsTracesView/components/TraceFilterContainer/TraceFilterContainer.stub'

let paginationMock: ReturnType<typeof createUsePaginationMock>
let traceFiltersMock: ReturnType<typeof createUseTraceFiltersMock>

vi.mock('@avenirs-esr/shared', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/shared')>()
  return {
    ...actual,
    usePagination: vi.fn(() => paginationMock)
  }
})

vi.mock('@/features/student/traces/composables/use-trace-filters/use-trace-filters', () => {
  return {
    useTraceFilters: vi.fn(() => traceFiltersMock)
  }
})

BddTest().given('a student tools traces view container', () => {
  let wrapper: VueWrapper<InstanceType<typeof StudentToolsTracesViewUnassociatedTab>>

  const stubs = {
    StudentToolsTracesViewNotice: {
      name: 'StudentToolsTracesViewNotice',
      template: '<div class="student-tools-traces-view-notice-stub" />'
    },
    StudentDetailedTraceCard: {
      name: 'StudentDetailedTraceCard',
      props: ['trace'],
      template: '<div class="student-detailed-trace-card-stub" />'
    },
    TraceFilterContainer: TraceFilterContainerStub,
    Pagination: PaginationStub
  }

  const mockedTracesData: PagedResponseTraceViewDTO = {
    data: [
      {
        id: '1',
        title: 'Trace 1',
        isAssociated: false,
        valorized: false,
        createdAt: '2024-01-01',
        updatedAt: '2024-01-01',
        willBeDeletedAt: '2024-02-01',
        authorType: ETraceAuthorType.PERSONAL
      },
      {
        id: '2',
        title: 'Trace 2',
        isAssociated: false,
        valorized: false,
        createdAt: '2024-01-02',
        updatedAt: '2024-01-02',
        willBeDeletedAt: '2024-02-02',
        authorType: ETraceAuthorType.PERSONAL
      },
      {
        id: '3',
        title: 'Trace 3',
        isAssociated: false,
        valorized: false,
        createdAt: '2024-01-03',
        updatedAt: '2024-01-03',
        willBeDeletedAt: '2024-02-03',
        authorType: ETraceAuthorType.PERSONAL
      },
      {
        id: '4',
        title: 'Trace 4',
        isAssociated: false,
        valorized: false,
        createdAt: '2024-01-04',
        updatedAt: '2024-01-04',
        willBeDeletedAt: '2024-02-04',
        authorType: ETraceAuthorType.PERSONAL
      }
    ],
    page: {
      page: 0,
      pageSize: 20,
      totalElements: 20,
      totalPages: 1
    }
  }

  BddTest().and('trace data is available', () => {
    beforeEach(async () => {
      vi.clearAllMocks()

      paginationMock = createUsePaginationMock()
      traceFiltersMock = createUseTraceFiltersMock()

      setActivePinia(createPinia())
      const handler = createTracesViewHandler(mockedTracesData)
      server.use(handler)

      wrapper = mountComponent(StudentToolsTracesViewUnassociatedTab, {
        props: {
          tracesSummary: {
            associated: 0,
            unassociated: 4,
            totalWarnings: 0,
            totalCriticals: 0
          }
        },
        global: {
          stubs
        },
        useTanstack: true,
        usePinia: true
      })

      await flushPromises()
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should render the TraceFilterContainer component', () => {
        const filters = wrapper.findComponent({ name: 'TraceFilterContainer' })
        expect(filters.exists()).toBe(true)
        expect(filters.props('isAssociated')).toBe(false)
      })

      BddTest().then('it should render the notice', () => {
        expect(wrapper.findComponent({ name: 'StudentToolsTracesViewNotice' }).exists()).toBe(true)
      })

      BddTest().then('it should render the Pagination component', () => {
        expect(wrapper.findComponent({ name: 'Pagination' }).exists()).toBe(true)
      })

      BddTest().then('it should render the correct number of trace cards', async () => {
        const traceCards = wrapper.findAllComponents({ name: 'StudentDetailedTraceCard' })
        expect(traceCards).toHaveLength(4)
      })

      BddTest().then('it should not render the no trace found text', () => {
        expect(wrapper.text()).not.toContain('Aucune trace trouvée.')
      })
    })

    BddTest().when('clicking on the filters buttons', () => {
      beforeEach(async () => {
        await flushPromises()
        await wrapper.find('.emit-update-filters').trigger('click')
      })

      BddTest().then('it should update current keyword, fromDate and skillIds in the mock', async () => {
        expect(traceFiltersMock.onUpdateFilters).toHaveBeenCalledWith({
          keyword: 'example',
          fromDate: '2025-10-10',
          skillIds: ['skill-1', 'skill-2']
        })
      })

      BddTest().then('it should reset current page', async () => {
        expect(paginationMock.resetCurrentPage).toHaveBeenCalled()
      })
    })

    BddTest().when('clicking on the page update buttons', () => {
      BddTest().then('it should update current page and page size in the mock', async () => {
        await flushPromises()
        await wrapper.find('.emit-current-page').trigger('click')
        expect(paginationMock.onUpdateCurrentPage).toHaveBeenCalledWith(5)
        expect(paginationMock.currentPage.value).toBe(5)

        await flushPromises()

        await wrapper.find('.emit-page-size').trigger('click')
        expect(paginationMock.onUpdatePageSize).toHaveBeenCalledWith(PageSizes.TWELVE)
        expect(paginationMock.pageSizeSelected.value).toBe(PageSizes.TWELVE)
        expect(paginationMock.currentPage.value).toBe(0)
      })
    })
  })

  BddTest().and('no trace data is available', () => {
    beforeEach(async () => {
      vi.clearAllMocks()
      setActivePinia(createPinia())

      wrapper = mountComponent(StudentToolsTracesViewUnassociatedTab, {
        props: {
          tracesSummary: {
            associated: 0,
            unassociated: 0,
            totalWarnings: 0,
            totalCriticals: 0
          }
        },
        global: {
          stubs
        },
        useTanstack: true,
        usePinia: true
      })
    })

    BddTest().when('the component is mounted', () => {
      BddTest().then('it should render the TraceFilterContainer component', () => {
        const filters = wrapper.findComponent({ name: 'TraceFilterContainer' })
        expect(filters.exists()).toBe(true)
        expect(filters.props('isAssociated')).toBe(false)
      })

      BddTest().then('it should not render any trace cards', () => {
        const cards = wrapper.findAllComponents({ name: 'StudentDetailedTraceCard' })
        expect(cards).toHaveLength(0)
      })

      BddTest().then('it should render the notice', () => {
        expect(wrapper.findComponent({ name: 'StudentToolsTracesViewNotice' }).exists()).toBe(true)
      })

      BddTest().then('it should not render the pagination', () => {
        expect(wrapper.findComponent({ name: 'Pagination' }).exists()).toBe(false)
      })

      BddTest().then('it should render the no trace found text', () => {
        expect(wrapper.text()).toContain('Aucune trace trouvée.')
      })
    })
  })

  BddTest().when('useSyncTotalPageCount synchronizes page count', () => {
    beforeEach(async () => {
      vi.clearAllMocks()

      paginationMock = createUsePaginationMock()
      traceFiltersMock = createUseTraceFiltersMock()

      setActivePinia(createPinia())
      const handler = createTracesViewHandler(mockedTracesData)
      server.use(handler)

      wrapper = mountComponent(StudentToolsTracesViewUnassociatedTab, {
        props: {
          tracesSummary: {
            associated: 0,
            unassociated: 4,
            totalWarnings: 0,
            totalCriticals: 0
          }
        },
        global: {
          stubs
        },
        useTanstack: true,
        usePinia: true
      })

      await flushPromises()
    })

    BddTest().then('it should synchronize pageInfo totalPages correctly', () => {
      const pagination = wrapper.findComponent(PaginationStub)
      const pageInfo = pagination.props('pageInfo')

      expect(pageInfo?.totalPages).toBeDefined()
      expect(pageInfo?.totalPages).toBeGreaterThanOrEqual(0)
    })

    BddTest().then('it should ensure pagination reflects current page info', () => {
      const pagination = wrapper.findComponent(PaginationStub)
      const pageInfo = pagination.props('pageInfo')

      expect(pageInfo?.page).toBeDefined()
      expect(pageInfo?.pageSize).toBeDefined()
      expect(pageInfo?.totalElements).toBeDefined()
      expect(pageInfo?.totalPages).toBeDefined()
    })
  })
})
