import type { PageInfoDTO } from '#shared/api/avenir-esr/index'
import type { Ref } from 'vue'
import { watch } from 'vue'

/**
 * Synchronizes the total number of pages used by `usePagination` with the
 * `totalPages` value from the API pagination information.
 *
 * The total page count is updated whenever `pageInfo` changes and contains
 * a defined `totalPages` value.
 *
 * @param pageInfo - Reactive reference to the API pagination information.
 * @param totalPageCountRef - Reactive reference to the total page count used by `usePagination`.
 *
 * @example
 * ```ts
 * const totalPageCountRef = ref(0)
 *
 * const { currentPage, pageSizeSelected } = usePagination(currentPageRef, pageSizeRef, totalPageCountRef)
 * const  { data } = useFetch({ currentPage, pageSizeSelected })
 *
 * const pageInfo = computed(() => data.value?.page)
 *
 * useSyncTotalPageCount(pageInfo, totalPageCountRef)
 * ```
 */
export function useSyncTotalPageCount (pageInfo: Ref<PageInfoDTO | undefined>, totalPageCountRef: Ref<number>) {
  watch(pageInfo, (newPageInfo) => {
    const newTotalPages = newPageInfo?.totalPages

    if (newTotalPages !== undefined) {
      totalPageCountRef.value = newTotalPages
    }
  })
}
