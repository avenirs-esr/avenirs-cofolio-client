import { PageSizes } from '@avenirs-esr/avenirs-dsav'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EGroupType } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComposable } from 'tests/utils'
import { beforeEach, expect, vi } from 'vitest'
import { nextTick } from 'vue'
import { usePaginatedStaffAdminGroups } from '@/features/staff/admin/composables/use-paginated-staff-admin-groups/use-paginated-staff-admin-groups'

function mountUsePaginatedStaffAdminGroups ({
  currentPage = 0,
  pageSize = PageSizes.TWELVE,
  keyword = undefined,
  types = undefined,
  enabled = true,
}: {
  currentPage?: number
  pageSize?: PageSizes
  keyword?: string
  types?: EGroupType[]
  enabled?: boolean
} = {}) {
  const currentPageRef = ref(currentPage)
  const pageSizeRef = ref(pageSize)
  const keywordRef = ref<string | undefined>(keyword)
  const typesRef = ref<EGroupType[] | undefined>(types)
  const enabledRef = ref(enabled)

  const { result } = mountComposable(() => usePaginatedStaffAdminGroups({
    currentPageRef,
    pageSizeRef,
    keywordRef,
    typesRef,
    enabledRef,
  }), { useTanstack: true })

  return {
    ...result,
    currentPageRef,
    pageSizeRef,
    keywordRef,
    typesRef,
    enabledRef,
  }
}

BddTest().given('a usePaginatedStaffAdminGroups composable', () => {
  BddTest().when('the composable is mounted', () => {
    let result: ReturnType<typeof mountUsePaginatedStaffAdminGroups>

    beforeEach(() => {
      result = mountUsePaginatedStaffAdminGroups()
    })

    BddTest().then('it should expose the pagination handlers', () => {
      expect(result.pageSizeSelected.value).toBe(PageSizes.TWELVE)
      expect(typeof result.onUpdateCurrentPage).toBe('function')
      expect(typeof result.onUpdatePageSize).toBe('function')
    })

    BddTest().then('it should return the groups and page info from the API', async () => {
      await vi.waitFor(() => {
        expect(result.groups.value.length).toBeGreaterThan(0)
        expect(result.pageInfo.value).toBeDefined()
      })
    })

    BddTest().then('it should return the fetching state', () => {
      expect(result.isFetching).toBeDefined()
    })

    BddTest().then('it should expose the error state', () => {
      expect(result.error).toBeDefined()
    })
  })

  BddTest().when('the current page changes', () => {
    let result: ReturnType<typeof mountUsePaginatedStaffAdminGroups>

    beforeEach(() => {
      result = mountUsePaginatedStaffAdminGroups()
    })

    BddTest().then('it should update the selected page', () => {
      result.onUpdateCurrentPage(1)

      expect(result.currentPageRef.value).toBe(1)
    })
  })

  BddTest().when('the page size changes', () => {
    let result: ReturnType<typeof mountUsePaginatedStaffAdminGroups>

    beforeEach(() => {
      result = mountUsePaginatedStaffAdminGroups()
    })

    BddTest().then('it should update the selected page size', () => {
      result.onUpdatePageSize(PageSizes.EIGHT)

      expect(result.pageSizeSelected.value).toBe(PageSizes.EIGHT)
      expect(result.pageSizeRef.value).toBe(PageSizes.EIGHT)
    })

    BddTest().then('it should reset the current page to 0', async () => {
      result.onUpdateCurrentPage(2)
      result.onUpdatePageSize(PageSizes.EIGHT)

      await nextTick()

      expect(result.currentPageRef.value).toBe(0)
    })
  })

  BddTest().when('the keyword changes', () => {
    let result: ReturnType<typeof mountUsePaginatedStaffAdminGroups>

    beforeEach(() => {
      result = mountUsePaginatedStaffAdminGroups()
    })

    BddTest().then('it should accept the new keyword', async () => {
      result.keywordRef.value = 'developers'
      await nextTick()

      expect(result.keywordRef.value).toBe('developers')
    })
  })

  BddTest().when('the group types change', () => {
    let result: ReturnType<typeof mountUsePaginatedStaffAdminGroups>

    beforeEach(() => {
      result = mountUsePaginatedStaffAdminGroups()
    })

    BddTest().then('it should accept the selected group types', async () => {
      result.typesRef.value = [EGroupType.PROGRAM]
      await nextTick()

      expect(result.typesRef.value).toEqual([EGroupType.PROGRAM])
    })
  })

  BddTest().when('the composable is disabled', () => {
    let result: ReturnType<typeof mountUsePaginatedStaffAdminGroups>

    beforeEach(() => {
      result = mountUsePaginatedStaffAdminGroups({ enabled: false })
    })

    BddTest().then('it should not fetch data', () => {
      expect(result.groups.value).toEqual([])
      expect(result.pageInfo.value).toBeUndefined()
      expect(result.isFetching.value).toBe(false)
    })
  })

  BddTest().when('the API returns updated pageInfo', () => {
    let result: ReturnType<typeof mountUsePaginatedStaffAdminGroups>

    beforeEach(async () => {
      result = mountUsePaginatedStaffAdminGroups()

      await vi.waitFor(() => {
        expect(result.pageInfo.value).toBeDefined()
      })
    })

    BddTest().then('it should expose the synchronized total page count', () => {
      expect(result.pageInfo.value?.totalPages).toBeDefined()
      expect(result.pageInfo.value?.totalPages).toBeGreaterThanOrEqual(0)
    })
  })

  BddTest().when('the total page count decreases', () => {
    let result: ReturnType<typeof mountUsePaginatedStaffAdminGroups>

    beforeEach(async () => {
      result = mountUsePaginatedStaffAdminGroups()

      await vi.waitFor(() => {
        expect(result.pageInfo.value).toBeDefined()
      })
    })

    BddTest().then('it should keep the current page within the valid range', async () => {
      const totalPages = result.pageInfo.value!.totalPages

      if (totalPages > 1) {
        result.onUpdateCurrentPage(totalPages - 1)

        await nextTick()

        result.keywordRef.value = 'non-existing-group'

        await vi.waitFor(() => {
          expect(result.pageInfo.value).toBeDefined()
        })

        expect(result.currentPageRef.value).toBeLessThanOrEqual(
          Math.max(0, result.pageInfo.value!.totalPages - 1)
        )
      }
    })
  })
})
