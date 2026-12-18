import type {
  EUserCategory,
  ExternalUserAffiliationOverviewDTO,
  GetAffiliationsParams,
  PageInfoDTO,
} from '#shared/api/avenir-esr'
import type { BaseApiException } from '#shared/exceptions'
import type { ComputedRef, Ref } from 'vue'
import { useGetAffiliations } from '#shared/api/avenir-esr'
import { PageSizes } from '@avenirs-esr/avenirs-dsav'
import { keepPreviousData } from '@tanstack/vue-query'
import { computed, ref, toValue, watch } from 'vue'

export interface UseInfinitePaginatedAffiliationsParams {
  pageSizeRef?: Ref<number>
  keywordRef?: Ref<string | undefined>
  categoriesRef?: Ref<EUserCategory[] | undefined>
  institutionIdsRef?: Ref<string[] | undefined>
  groupIdsRef?: Ref<string[] | undefined>
}

export interface UseInfinitePaginatedAffiliationsResult {
  affiliations: Ref<ExternalUserAffiliationOverviewDTO[]>
  page: Ref<number>
  pageInfo: ComputedRef<PageInfoDTO>
  isFetching: Ref<boolean>
  error: Ref<BaseApiException | null> | Ref<undefined>
  hasMoreAffiliations: ComputedRef<boolean>
  loadMoreAffiliations: () => void
  resetPagination: () => void
}

export function useInfinitePaginatedAffiliations ({
  pageSizeRef,
  keywordRef,
  categoriesRef,
  institutionIdsRef,
  groupIdsRef,
}: UseInfinitePaginatedAffiliationsParams = {}): UseInfinitePaginatedAffiliationsResult {
  const page = ref(0)
  const pageSize = computed(() => toValue(pageSizeRef) ?? PageSizes.TWELVE)
  const params = computed<GetAffiliationsParams>(() => ({
    page: page.value,
    pageSize: pageSize.value,
    keyword: toValue(keywordRef),
    categories: toValue(categoriesRef),
    institutionIds: toValue(institutionIdsRef),
    groupIds: toValue(groupIdsRef),
  }))

  const { data, error, isFetching } = useGetAffiliations(params, {
    query: { placeholderData: keepPreviousData }
  })

  const affiliations = ref<ExternalUserAffiliationOverviewDTO[]>([])
  const pageInfo = computed<PageInfoDTO>(() => data.value?.page ?? {
    page: page.value,
    pageSize: pageSize.value,
    totalElements: 0,
    totalPages: 0,
  })

  watch(data, (response) => {
    if (!response) {
      return
    }

    affiliations.value = response.page.page === 0
      ? response.data
      : [...affiliations.value, ...response.data]
  }, { immediate: true })

  function resetPagination () {
    page.value = 0
    affiliations.value = []
  }

  const filters = computed(() => ({
    keyword: toValue(keywordRef),
    categories: toValue(categoriesRef),
    institutionIds: toValue(institutionIdsRef),
    groupIds: toValue(groupIdsRef),
  }))

  watch(filters, resetPagination, { deep: true })
  watch(pageSize, resetPagination)

  const hasMoreAffiliations = computed(() => page.value < pageInfo.value.totalPages - 1)

  function loadMoreAffiliations () {
    if (!isFetching.value && hasMoreAffiliations.value) {
      page.value += 1
    }
  }

  return {
    affiliations,
    page,
    pageInfo,
    isFetching,
    error,
    hasMoreAffiliations,
    loadMoreAffiliations,
    resetPagination,
  }
}
