import type { PageInfoDTO } from '#shared/api/avenir-esr/index'
import type { Ref } from 'vue'
import { useSyncTotalPageCount } from '#shared/composables/use-sync-total-page-count/use-sync-total-page-count'
import { mountComposable } from '#shared/test-utils/mount-composable'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { afterEach, beforeEach, expect } from 'vitest'
import { nextTick, ref } from 'vue'

BddTest().given('a useSyncTotalPageCount composable', () => {
  let pageInfo: Ref<PageInfoDTO | undefined>
  let totalPageCountRef: Ref<number>
  let unmount: (() => void) | undefined

  function mountSyncTotalPageCount () {
    const mounted = mountComposable(() => {
      useSyncTotalPageCount(pageInfo, totalPageCountRef)
    }, {})
    unmount = mounted.unmount
  }

  beforeEach(() => {
    pageInfo = ref(undefined)
    totalPageCountRef = ref(0)
  })

  afterEach(() => {
    unmount?.()
    unmount = undefined
  })

  BddTest().when('pageInfo is undefined', () => {
    beforeEach(() => {
      mountSyncTotalPageCount()
    })

    BddTest().then('totalPageCountRef should remain unchanged', () => {
      expect(totalPageCountRef.value).toBe(0)
    })
  })

  BddTest().when('pageInfo is provided', () => {
    beforeEach(() => {
      mountSyncTotalPageCount()
      pageInfo.value = { totalPages: 10 } as PageInfoDTO
    })

    BddTest().then('totalPageCountRef should be synchronized with totalPages', async () => {
      await nextTick()

      expect(totalPageCountRef.value).toBe(10)
    })
  })

  BddTest().when('pageInfo is updated', () => {
    beforeEach(async () => {
      mountSyncTotalPageCount()
      pageInfo.value = { totalPages: 10 } as PageInfoDTO
      await nextTick()

      pageInfo.value = { totalPages: 5 } as PageInfoDTO
      await nextTick()
    })

    BddTest().then('totalPageCountRef should be updated', () => {
      expect(totalPageCountRef.value).toBe(5)
    })
  })

  BddTest().when('pageInfo has no totalPages', () => {
    beforeEach(async () => {
      mountSyncTotalPageCount()
      totalPageCountRef.value = 3
      pageInfo.value = {} as PageInfoDTO
      await nextTick()
    })

    BddTest().then('totalPageCountRef should remain unchanged', () => {
      expect(totalPageCountRef.value).toBe(3)
    })
  })

  BddTest().when('pageInfo is updated after unmounting', () => {
    beforeEach(async () => {
      mountSyncTotalPageCount()
      unmount?.()
      unmount = undefined

      pageInfo.value = { totalPages: 10 } as PageInfoDTO
      await nextTick()
    })

    BddTest().then('totalPageCountRef should remain unchanged', () => {
      expect(totalPageCountRef.value).toBe(0)
    })
  })
})
