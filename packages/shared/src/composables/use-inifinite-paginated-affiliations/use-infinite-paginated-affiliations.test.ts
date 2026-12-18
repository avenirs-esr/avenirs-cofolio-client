import { useInfinitePaginatedAffiliations } from '#shared/composables/use-inifinite-paginated-affiliations/use-inifinite-paginated-affiliations'
import { mountComposable } from '#shared/test-utils/mount-composable'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { ref } from 'vue'

function mountUseInfinitePaginatedAffiliations () {
  const pageSizeRef = ref(8)
  const keywordRef = ref<string | undefined>(undefined)

  const { result } = mountComposable(() => useInfinitePaginatedAffiliations({
    pageSizeRef,
    keywordRef,
  }), { useTanstack: true })

  return { ...result, keywordRef }
}

BddTest().given('a useInfinitePaginatedAffiliations composable', () => {
  BddTest().when('the first affiliations page is loaded', () => {
    let result: ReturnType<typeof mountUseInfinitePaginatedAffiliations>

    beforeEach(async () => {
      result = mountUseInfinitePaginatedAffiliations()

      await vi.waitFor(() => {
        expect(result.affiliations.value).toHaveLength(8)
      })
    })

    BddTest().then('it should expose the first page and indicate more results are available', () => {
      expect(result.page.value).toBe(0)
      expect(result.pageInfo.value.totalPages).toBe(4)
      expect(result.hasMoreAffiliations.value).toBe(true)
    })
  })

  BddTest().when('more affiliations are loaded', () => {
    let result: ReturnType<typeof mountUseInfinitePaginatedAffiliations>

    beforeEach(async () => {
      result = mountUseInfinitePaginatedAffiliations()

      await vi.waitFor(() => {
        expect(result.affiliations.value).toHaveLength(8)
      })

      result.loadMoreAffiliations()

      await vi.waitFor(() => {
        expect(result.affiliations.value).toHaveLength(16)
      })
    })

    BddTest().then('it should append the next page without duplicate users', () => {
      expect(result.page.value).toBe(1)
      expect(new Set(result.affiliations.value.map(user => user.id)).size).toBe(16)
    })
  })

  BddTest().when('a filter changes after loading another page', () => {
    let result: ReturnType<typeof mountUseInfinitePaginatedAffiliations>
    const keyword = 'Prénom 1'

    beforeEach(async () => {
      result = mountUseInfinitePaginatedAffiliations()

      await vi.waitFor(() => {
        expect(result.affiliations.value).toHaveLength(8)
      })

      result.loadMoreAffiliations()

      await vi.waitFor(() => {
        expect(result.page.value).toBe(1)
        expect(result.affiliations.value).toHaveLength(16)
      })

      result.keywordRef.value = keyword

      await vi.waitFor(() => {
        expect(result.page.value).toBe(0)
        expect(result.affiliations.value).toHaveLength(8)
        expect(result.affiliations.value.every(user => user.firstName.includes(keyword))).toBe(true)
      })
    })

    BddTest().then('it should reset to the first filtered page', () => {
      expect(result.pageInfo.value.page).toBe(0)
      expect(result.pageInfo.value.totalElements).toBe(11)
    })
  })
})
