import type { PageSizes } from '@avenirs-esr/avenirs-dsav'
import type { BaseApiException } from '@avenirs-esr/shared'
import type { FeedbackStaffListItemDTO, PagedResponseFeedbackStaffListItemDTO, PageInfoDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { UseQueryOptions, UseQueryReturnType } from '@tanstack/vue-query'
import type { ComputedRef, MaybeRef, Ref } from 'vue'
import { usePagination, useSyncTotalPageCount } from '@avenirs-esr/shared'
import { EFeedbackStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { keepPreviousData } from '@tanstack/vue-query'

type FetchFn = (
  params: MaybeRef<{ page: number, pageSize: PageSizes, status?: EFeedbackStatus }>,
  options?: { query?: Partial<UseQueryOptions<PagedResponseFeedbackStaffListItemDTO, BaseApiException>> }
) => UseQueryReturnType<PagedResponseFeedbackStaffListItemDTO, BaseApiException>

export interface UsePaginatedStaffFeedbacksParams {
  currentPageRef: Ref<number>
  pageSizeRef: Ref<PageSizes>
  selectedActivityIdRef?: Ref<string | undefined>
  selectedStatusRef?: Ref<'ALL' | EFeedbackStatus>
  fetchFn: FetchFn
}

export interface UsePaginatedStaffFeedbacksResult {
  feedbacks: ComputedRef<FeedbackStaffListItemDTO[]>
  pageInfo: ComputedRef<PageInfoDTO | undefined>
  isFetching: Ref<boolean>
  error: Ref<BaseApiException | null> | Ref<undefined>
  pageSizeSelected: Ref<PageSizes>
  onUpdateCurrentPage: (page: number) => void
  onUpdatePageSize: (size: number) => void
}

export function usePaginatedStaffFeedbacks ({ currentPageRef, pageSizeRef, selectedActivityIdRef, selectedStatusRef, fetchFn }: UsePaginatedStaffFeedbacksParams): UsePaginatedStaffFeedbacksResult {
  const totalPageCountRef = ref<number>(0)

  const filters = computed(() => ({
    activityId: selectedActivityIdRef?.value,
    status: selectedStatusRef?.value === 'ALL' ? undefined : selectedStatusRef?.value
  }))

  const {
    currentPage,
    pageSizeSelected,
    onUpdateCurrentPage,
    onUpdatePageSize
  } = usePagination(currentPageRef, pageSizeRef, totalPageCountRef, filters)

  const statuses = computed(() => {
    if (!selectedStatusRef || selectedStatusRef.value === 'ALL') {
      return
    }

    if (selectedStatusRef.value === EFeedbackStatus.SUBMITTED) {
      return [EFeedbackStatus.SUBMITTED, EFeedbackStatus.SEEN]
    }

    return [selectedStatusRef.value]
  })
  const params = computed(() => ({
    page: currentPage.value,
    pageSize: pageSizeSelected.value,
    activityId: selectedActivityIdRef?.value,
    statuses: statuses.value
  }))
  const { data, error, isFetching } = fetchFn(params, { query: { placeholderData: keepPreviousData } })

  const feedbacks = computed(() => data.value?.data ?? [])
  const pageInfo = computed(() => data.value?.page)

  useSyncTotalPageCount(pageInfo, totalPageCountRef)

  return {
    feedbacks,
    pageInfo,
    isFetching,
    error,
    pageSizeSelected,
    onUpdateCurrentPage,
    onUpdatePageSize
  }
}
