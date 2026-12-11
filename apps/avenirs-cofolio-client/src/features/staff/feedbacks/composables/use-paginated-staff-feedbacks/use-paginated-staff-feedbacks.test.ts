import type { PagedResponseFeedbackStaffListItemDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { Ref } from 'vue'
import { PageSizes } from '@avenirs-esr/avenirs-dsav'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { BaseApiException } from '@avenirs-esr/shared'
import { EFeedbackStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { keepPreviousData } from '@tanstack/vue-query'
import { mountComposable } from 'tests/utils'
import { beforeEach, expect, vi } from 'vitest'
import { nextTick, unref } from 'vue'
import { createMockedPagedResponseFeedbackStaffListItemDTO } from '@/__mocks__/fixtures/staffs/feedbacks.fixtures'
import { usePaginatedStaffFeedbacks } from '@/features/staff/feedbacks/composables/use-paginated-staff-feedbacks/use-paginated-staff-feedbacks'

const page = createMockedPagedResponseFeedbackStaffListItemDTO(PageSizes.TWELVE, 6, 0)

const mockError = new BaseApiException('error')

function makeMockFetchFn (overrides?: {
  data?: ReturnType<typeof ref<PagedResponseFeedbackStaffListItemDTO | undefined>>
  error?: ReturnType<typeof ref<BaseApiException | null>>
  isFetching?: ReturnType<typeof ref<boolean>>
}) {
  return vi.fn().mockReturnValue({
    data: overrides?.data ?? ref<PagedResponseFeedbackStaffListItemDTO>(page),
    error: overrides?.error ?? ref(null),
    isFetching: overrides?.isFetching ?? ref(false),
  })
}

function mountUsePaginatedStaffFeedbacks ({
  fetchFn = makeMockFetchFn(),
  currentPage = 0,
  pageSize = PageSizes.TWELVE,
  selectedActivityIdRef,
  selectedStatusRef,
}: {
  fetchFn?: ReturnType<typeof makeMockFetchFn>
  currentPage?: number
  pageSize?: PageSizes
  selectedActivityIdRef?: Ref<string | undefined>
  selectedStatusRef?: Ref<'ALL' | EFeedbackStatus>
} = {}) {
  const currentPageRef = ref(currentPage)
  const pageSizeRef = ref(pageSize)

  const { result } = mountComposable(() =>
    usePaginatedStaffFeedbacks({
      currentPageRef,
      pageSizeRef,
      selectedActivityIdRef,
      selectedStatusRef,
      fetchFn,
    }), {})

  return {
    result,
    currentPageRef,
    pageSizeRef,
  }
}

BddTest().given('a usePaginatedStaffFeedbacks composable', () => {
  BddTest().when('fetchFn returns valid data', () => {
    let mounted: ReturnType<typeof mountUsePaginatedStaffFeedbacks>

    beforeEach(() => {
      mounted = mountUsePaginatedStaffFeedbacks()
    })

    BddTest().then('it should return feedbacks and pageInfo from data', () => {
      expect(mounted.result.feedbacks.value).toEqual(page.data)
      expect(mounted.result.pageInfo.value).toEqual(page.page)
    })

    BddTest().then('it should return isFetching as false', () => {
      expect(mounted.result.isFetching.value).toBe(false)
    })

    BddTest().then('it should return no error', () => {
      expect(mounted.result.error.value).toBeNull()
    })

    BddTest().then('it should expose pageSizeSelected, onUpdateCurrentPage and onUpdatePageSize', () => {
      expect(mounted.result.pageSizeSelected.value).toBe(PageSizes.TWELVE)
      expect(typeof mounted.result.onUpdateCurrentPage).toBe('function')
      expect(typeof mounted.result.onUpdatePageSize).toBe('function')
    })
  })

  BddTest().when('fetchFn is called', () => {
    let fetchFn: ReturnType<typeof makeMockFetchFn>
    let mounted: ReturnType<typeof mountUsePaginatedStaffFeedbacks>

    beforeEach(() => {
      fetchFn = makeMockFetchFn()
      mounted = mountUsePaginatedStaffFeedbacks({ fetchFn, pageSize: PageSizes.FOUR })
    })

    BddTest().then('it should call with the correct params and options', () => {
      const [params, options] = fetchFn.mock.calls[0]

      expect(unref(params)).toEqual(expect.objectContaining({
        page: 0,
        pageSize: PageSizes.FOUR,
      }))
      expect(options).toEqual(expect.objectContaining({
        query: expect.objectContaining({
          placeholderData: keepPreviousData,
        }),
      }))
    })

    BddTest().then('it should not filter by status when ALL is selected', () => {
      const fetchFn = makeMockFetchFn()

      mountUsePaginatedStaffFeedbacks({
        fetchFn,
        pageSize: PageSizes.FOUR,
        selectedStatusRef: ref('ALL'),
      })

      const [params] = fetchFn.mock.calls[0]

      expect(unref(params)).toEqual(expect.objectContaining({
        page: 0,
        pageSize: PageSizes.FOUR,
        statuses: undefined,
      }))
    })

    BddTest().then('it should request SUBMITTED and SEEN statuses when SUBMITTED is selected', () => {
      const fetchFn = makeMockFetchFn()

      mountUsePaginatedStaffFeedbacks({
        fetchFn,
        pageSize: PageSizes.FOUR,
        selectedStatusRef: ref(EFeedbackStatus.SUBMITTED),
      })

      const [params] = fetchFn.mock.calls[0]

      expect(unref(params)).toEqual(expect.objectContaining({
        page: 0,
        pageSize: PageSizes.FOUR,
        statuses: [EFeedbackStatus.SUBMITTED, EFeedbackStatus.SEEN],
      }))
    })

    BddTest().then('it should filter by the selected status', () => {
      const fetchFn = makeMockFetchFn()

      mountUsePaginatedStaffFeedbacks({
        fetchFn,
        pageSize: PageSizes.FOUR,
        selectedStatusRef: ref(EFeedbackStatus.NEW),
      })

      const [params] = fetchFn.mock.calls[0]

      expect(unref(params)).toEqual(expect.objectContaining({
        statuses: [EFeedbackStatus.NEW],
      }))
    })

    BddTest().then('it should not filter by activityId when none is selected', () => {
      const fetchFn = makeMockFetchFn()

      mountUsePaginatedStaffFeedbacks({ fetchFn, pageSize: PageSizes.FOUR })

      const [params] = fetchFn.mock.calls[0]

      expect(unref(params)).toEqual(expect.objectContaining({
        activityId: undefined,
      }))
    })

    BddTest().then('it should filter by the selected activityId', () => {
      const fetchFn = makeMockFetchFn()

      mountUsePaginatedStaffFeedbacks({
        fetchFn,
        pageSize: PageSizes.FOUR,
        selectedActivityIdRef: ref('activity-1'),
      })

      const [params] = fetchFn.mock.calls[0]

      expect(unref(params)).toEqual(expect.objectContaining({
        activityId: 'activity-1',
      }))
    })

    BddTest().then('it should combine activityId and status filters', () => {
      const fetchFn = makeMockFetchFn()

      mountUsePaginatedStaffFeedbacks({
        fetchFn,
        pageSize: PageSizes.FOUR,
        selectedActivityIdRef: ref('activity-1'),
        selectedStatusRef: ref(EFeedbackStatus.NEW),
      })

      const [params] = fetchFn.mock.calls[0]

      expect(unref(params)).toEqual(expect.objectContaining({
        activityId: 'activity-1',
        statuses: [EFeedbackStatus.NEW],
      }))
    })

    BddTest().then('it should update params when current page changes', async () => {
      mounted.result.onUpdateCurrentPage(1)
      await nextTick()

      const [params] = fetchFn.mock.calls.at(-1)!

      expect(unref(params)).toEqual(expect.objectContaining({
        page: 1,
        pageSize: PageSizes.FOUR,
      }))
    })

    BddTest().then('it should update params when page size changes and reset current page', async () => {
      mounted.result.onUpdateCurrentPage(1)
      await nextTick()

      mounted.result.onUpdatePageSize(PageSizes.TWELVE)
      await nextTick()

      const [params] = fetchFn.mock.calls.at(-1)!

      expect(mounted.currentPageRef.value).toBe(0)
      expect(mounted.result.pageSizeSelected.value).toBe(PageSizes.TWELVE)
      expect(unref(params)).toEqual(expect.objectContaining({
        page: 0,
        pageSize: PageSizes.TWELVE,
      }))
    })

    BddTest().then('it should update params when the selected activityId changes', async () => {
      const fetchFn = makeMockFetchFn()
      const selectedActivityIdRef = ref<string | undefined>('activity-1')

      mountUsePaginatedStaffFeedbacks({ fetchFn, selectedActivityIdRef })

      selectedActivityIdRef.value = 'activity-2'
      await nextTick()

      const [params] = fetchFn.mock.calls.at(-1)!

      expect(unref(params)).toEqual(expect.objectContaining({
        activityId: 'activity-2',
      }))
    })

    BddTest().then('it should update params when the selected status changes', async () => {
      const fetchFn = makeMockFetchFn()
      const selectedStatusRef = ref<'ALL' | EFeedbackStatus>('ALL')

      mountUsePaginatedStaffFeedbacks({ fetchFn, selectedStatusRef })

      selectedStatusRef.value = EFeedbackStatus.NEW
      await nextTick()

      const [params] = fetchFn.mock.calls.at(-1)!

      expect(unref(params)).toEqual(expect.objectContaining({
        statuses: [EFeedbackStatus.NEW],
      }))
    })
  })

  BddTest().when('fetchFn returns isFetching as true', () => {
    let result: ReturnType<typeof mountUsePaginatedStaffFeedbacks>['result']

    beforeEach(() => {
      result = mountUsePaginatedStaffFeedbacks({
        fetchFn: makeMockFetchFn({ isFetching: ref(true) }),
      }).result
    })

    BddTest().then('it should return isFetching as true', () => {
      expect(result.isFetching.value).toBe(true)
    })
  })

  BddTest().when('fetchFn returns undefined data and an error', () => {
    let result: ReturnType<typeof mountUsePaginatedStaffFeedbacks>['result']

    beforeEach(() => {
      result = mountUsePaginatedStaffFeedbacks({
        fetchFn: makeMockFetchFn({
          data: ref(undefined),
          error: ref(mockError),
        }),
      }).result
    })

    BddTest().then('it should return empty feedbacks and undefined pageInfo', () => {
      expect(result.feedbacks.value).toEqual([])
      expect(result.pageInfo.value).toBeUndefined()
    })

    BddTest().then('it should return the error', () => {
      expect(result.error.value).toBe(mockError)
    })
  })

  BddTest().when('fetchFn returns updated pageInfo', () => {
    let data: Ref<PagedResponseFeedbackStaffListItemDTO | undefined>
    let mounted: ReturnType<typeof mountUsePaginatedStaffFeedbacks>

    beforeEach(async () => {
      data = ref(page)
      mounted = mountUsePaginatedStaffFeedbacks({
        fetchFn: makeMockFetchFn({ data })
      })

      await nextTick()
    })

    BddTest().then('it should synchronize the total page count', async () => {
      expect(mounted.result.pageInfo.value?.totalPages).toBe(page.page.totalPages)

      data.value = {
        ...page,
        page: {
          ...page.page,
          totalPages: 3
        }
      }

      await nextTick()

      expect(mounted.result.pageInfo.value?.totalPages).toBe(3)
    })
  })
})
