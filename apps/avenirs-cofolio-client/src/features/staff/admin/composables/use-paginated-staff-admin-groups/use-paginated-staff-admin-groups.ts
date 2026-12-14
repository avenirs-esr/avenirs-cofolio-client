import type { PageSizes } from '@avenirs-esr/avenirs-dsav'
import type { BaseApiException } from '@avenirs-esr/shared'
import type { EGroupType, GroupOverviewDTO, PageInfoDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { ComputedRef, Ref } from 'vue'
import { usePagination, useSyncTotalPageCount } from '@avenirs-esr/shared'
import { useGetGroups } from '@avenirs-esr/shared/api/avenir-esr'
import { keepPreviousData } from '@tanstack/vue-query'

export interface UsePaginatedStaffAdminGroupsParams {
  currentPageRef: Ref<number>
  pageSizeRef: Ref<PageSizes>
  keywordRef: Ref<string | undefined>
  typesRef: Ref<EGroupType[] | undefined>
  enabledRef: Ref<boolean>
}

export interface UsePaginatedStaffAdminGroupsResult {
  groups: ComputedRef<GroupOverviewDTO[]>
  pageInfo: ComputedRef<PageInfoDTO | undefined>
  isFetching: Ref<boolean>
  error: Ref<BaseApiException | null> | Ref<undefined>
  pageSizeSelected: Ref<PageSizes>
  onUpdateCurrentPage: (page: number) => void
  onUpdatePageSize: (size: number) => void
}

export function usePaginatedStaffAdminGroups ({
  currentPageRef,
  pageSizeRef,
  keywordRef,
  typesRef,
  enabledRef,
}: UsePaginatedStaffAdminGroupsParams): UsePaginatedStaffAdminGroupsResult {
  const totalPageCountRef = ref<number>(0)

  const filters = computed(() => ({
    keyword: keywordRef.value,
    types: typesRef.value,
  }))

  const {
    currentPage,
    pageSizeSelected,
    onUpdateCurrentPage,
    onUpdatePageSize
  } = usePagination(currentPageRef, pageSizeRef, totalPageCountRef, filters)

  const params = computed(() => ({
    page: currentPage.value,
    pageSize: pageSizeSelected.value,
    keyword: keywordRef.value,
    types: typesRef.value,
  }))

  const { data, error, isFetching } = useGetGroups(params, {
    query: { placeholderData: keepPreviousData, enabled: enabledRef.value }
  })

  const groups = computed(() => data.value?.data ?? [])
  const pageInfo = computed(() => data.value?.page)

  useSyncTotalPageCount(pageInfo, totalPageCountRef)

  return {
    groups,
    pageInfo,
    isFetching,
    error,
    pageSizeSelected,
    onUpdateCurrentPage,
    onUpdatePageSize
  }
}
