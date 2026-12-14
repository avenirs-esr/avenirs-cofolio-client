import type { PageSizes } from '@avenirs-esr/avenirs-dsav'
import type { Ref } from 'vue'
import { toRef, watch } from 'vue'

/**
 * Composable for managing pagination state, including current page, page size, and total pages.
 * @param storeCurrentPage The reactive reference to the current page number in the store.
 * @param storePageSizeSelected The reactive reference to the selected page size in the store.
 * @param totalPages The reactive reference to the total number of pages (to be synchronized with the use of `useSyncTotalPageCount`).
 * @param filters Optional reactive reference to filters that should reset the current page when changed.
 * @returns An object containing the current page, selected page size, and functions to update them and reset the current page.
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
export function usePagination (
  storeCurrentPage: Ref<number>,
  storePageSizeSelected: Ref<PageSizes>,
  totalPages: Readonly<Ref<number | undefined>>,
  filters?: Readonly<Ref<unknown>>
) {
  const currentPage = toRef(storeCurrentPage)
  const pageSizeSelected = toRef(storePageSizeSelected)
  const totalPageCount = toRef(totalPages)

  function onUpdateCurrentPage (pageNumber: number) {
    currentPage.value = pageNumber
  }

  function onUpdatePageSize (pageSize: PageSizes) {
    pageSizeSelected.value = pageSize
  }

  function resetCurrentPage () {
    currentPage.value = 0
  }

  watch(totalPageCount, (pages) => {
    if (pages !== undefined) {
      const lastValidIndex = Math.max(0, pages - 1)
      if (currentPage.value > lastValidIndex) {
        currentPage.value = lastValidIndex
      }
    }
  })

  if (filters) {
    watch(filters, resetCurrentPage, { deep: true })
  }

  watch(pageSizeSelected, () => {
    resetCurrentPage()
  }, { immediate: true })

  return {
    currentPage,
    pageSizeSelected,
    onUpdateCurrentPage,
    onUpdatePageSize,
    resetCurrentPage
  }
}
