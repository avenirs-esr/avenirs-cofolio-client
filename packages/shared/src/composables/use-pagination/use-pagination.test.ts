import type { Ref } from 'vue'
import { usePagination } from '#shared/composables/use-pagination/use-pagination'
import { PageSizes } from '@avenirs-esr/avenirs-dsav'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { beforeEach, expect } from 'vitest'
import { nextTick, ref } from 'vue'

BddTest().given('an usePagination composable', () => {
  let storeCurrentPage: Ref<number>
  let storePageSizeSelected: Ref<PageSizes>
  let totalPages: Ref<number | undefined>
  let pagination: ReturnType<typeof usePagination>

  beforeEach(() => {
    storeCurrentPage = ref(2)
    storePageSizeSelected = ref(PageSizes.FOUR)
    totalPages = ref(10)
    pagination = usePagination(storeCurrentPage, storePageSizeSelected, totalPages)
  })

  BddTest().and('initial pagination state', () => {
    BddTest().when('the composable is initialized', () => {
      BddTest().then('currentPage should be reset to 0', () => {
        expect(pagination.currentPage.value).toBe(0)
        expect(storeCurrentPage.value).toBe(0)
      })

      BddTest().then('pageSizeSelected should equal storePageSizeSelected', () => {
        expect(pagination.pageSizeSelected.value).toBe(PageSizes.FOUR)
      })

      BddTest().then('it should expose required properties and methods', () => {
        expect(pagination).toHaveProperty('currentPage')
        expect(pagination).toHaveProperty('pageSizeSelected')
        expect(pagination).toHaveProperty('onUpdateCurrentPage')
        expect(pagination).toHaveProperty('onUpdatePageSize')
        expect(pagination).toHaveProperty('resetCurrentPage')

        expect(typeof pagination.onUpdateCurrentPage).toBe('function')
        expect(typeof pagination.onUpdatePageSize).toBe('function')
        expect(typeof pagination.resetCurrentPage).toBe('function')
      })
    })
  })

  BddTest().and('current page management', () => {
    BddTest().when('onUpdateCurrentPage is called', () => {
      beforeEach(() => {
        pagination.onUpdateCurrentPage(5)
      })

      BddTest().then('currentPage should be updated in the store', () => {
        expect(pagination.currentPage.value).toBe(5)
        expect(storeCurrentPage.value).toBe(5)
      })
    })

    BddTest().when('resetCurrentPage is called', () => {
      beforeEach(() => {
        pagination.onUpdateCurrentPage(5)
        pagination.resetCurrentPage()
      })

      BddTest().then('currentPage should be reset to 0', () => {
        expect(pagination.currentPage.value).toBe(0)
        expect(storeCurrentPage.value).toBe(0)
      })
    })
  })

  BddTest().and('page size management', () => {
    BddTest().when('onUpdatePageSize is called', () => {
      beforeEach(() => {
        pagination.onUpdateCurrentPage(5)
        pagination.onUpdatePageSize(PageSizes.TWELVE)
      })

      BddTest().then('pageSizeSelected should be updated in the store', () => {
        expect(pagination.pageSizeSelected.value).toBe(PageSizes.TWELVE)
        expect(storePageSizeSelected.value).toBe(PageSizes.TWELVE)
      })

      BddTest().then('currentPage should be reset to 0', async () => {
        await nextTick()

        expect(pagination.currentPage.value).toBe(0)
        expect(storeCurrentPage.value).toBe(0)
      })
    })

    BddTest().when('pageSizeSelected is changed externally', () => {
      beforeEach(() => {
        pagination.onUpdateCurrentPage(4)
        storePageSizeSelected.value = PageSizes.EIGHT
      })

      BddTest().then('currentPage should be reset to 0', async () => {
        await nextTick()

        expect(pagination.currentPage.value).toBe(0)
        expect(storeCurrentPage.value).toBe(0)
      })
    })
  })

  BddTest().and('total pages management', () => {
    BddTest().when('totalPages is updated', () => {
      BddTest().then('currentPage should be adjusted when it exceeds the last valid index', async () => {
        pagination.onUpdateCurrentPage(12)

        totalPages.value = 5
        await nextTick()

        expect(pagination.currentPage.value).toBe(4)
        expect(storeCurrentPage.value).toBe(4)
      })

      BddTest().then('currentPage should not change when it is within the valid range', async () => {
        pagination.onUpdateCurrentPage(3)

        totalPages.value = 5
        await nextTick()

        expect(pagination.currentPage.value).toBe(3)
      })

      BddTest().then('currentPage should be reset to 0 when totalPages becomes 1', async () => {
        pagination.onUpdateCurrentPage(5)

        totalPages.value = 1
        await nextTick()

        expect(pagination.currentPage.value).toBe(0)
      })

      BddTest().then('currentPage should be reset to 0 when totalPages becomes 0', async () => {
        pagination.onUpdateCurrentPage(5)

        totalPages.value = 0
        await nextTick()

        expect(pagination.currentPage.value).toBe(0)
      })

      BddTest().then('currentPage should not change when totalPages becomes undefined', async () => {
        pagination.onUpdateCurrentPage(5)

        totalPages.value = undefined
        await nextTick()

        expect(pagination.currentPage.value).toBe(5)
      })
    })
  })

  BddTest().and('filters management', () => {
    let filters: Ref<{ search: string, statuses: string[] }>

    beforeEach(() => {
      filters = ref({
        search: '',
        statuses: []
      })

      pagination = usePagination(storeCurrentPage, storePageSizeSelected, totalPages, filters)
    })

    BddTest().when('filters are updated', () => {
      beforeEach(() => {
        pagination.onUpdateCurrentPage(5)
        filters.value = {
          search: 'activity',
          statuses: []
        }
      })

      BddTest().then('currentPage should be reset to 0', async () => {
        await nextTick()

        expect(pagination.currentPage.value).toBe(0)
        expect(storeCurrentPage.value).toBe(0)
      })
    })

    BddTest().when('a nested filter is updated', () => {
      beforeEach(() => {
        pagination.onUpdateCurrentPage(5)
        filters.value.statuses.push('SUBMITTED')
      })

      BddTest().then('currentPage should be reset to 0', async () => {
        await nextTick()

        expect(pagination.currentPage.value).toBe(0)
        expect(storeCurrentPage.value).toBe(0)
      })
    })

    BddTest().when('filters are not modified', () => {
      beforeEach(() => {
        pagination.onUpdateCurrentPage(5)
      })

      BddTest().then('currentPage should not change', async () => {
        await nextTick()

        expect(pagination.currentPage.value).toBe(5)
        expect(storeCurrentPage.value).toBe(5)
      })
    })
  })

  BddTest().and('multiple pagination instances', () => {
    let storePage1: Ref<number>
    let storePageSize1: Ref<PageSizes>
    let storePage2: Ref<number>
    let storePageSize2: Ref<PageSizes>
    let pagination1: ReturnType<typeof usePagination>
    let pagination2: ReturnType<typeof usePagination>

    beforeEach(() => {
      storePage1 = ref(1)
      storePageSize1 = ref(PageSizes.FOUR)
      storePage2 = ref(3)
      storePageSize2 = ref(PageSizes.EIGHT)

      pagination1 = usePagination(storePage1, storePageSize1, ref(10))
      pagination2 = usePagination(storePage2, storePageSize2, ref(10))
    })

    BddTest().then('each instance should be independent', async () => {
      pagination1.onUpdateCurrentPage(7)
      pagination2.onUpdateCurrentPage(2)

      expect(pagination1.currentPage.value).toBe(7)
      expect(pagination2.currentPage.value).toBe(2)

      pagination1.onUpdatePageSize(PageSizes.TWELVE)
      await nextTick()

      expect(pagination1.pageSizeSelected.value).toBe(PageSizes.TWELVE)
      expect(pagination1.currentPage.value).toBe(0)

      expect(pagination2.pageSizeSelected.value).toBe(PageSizes.EIGHT)
      expect(pagination2.currentPage.value).toBe(2)
    })
  })
})
