import {
  createMockedGetAvailableToolsResponse,
  createMockedGetLocalToolsResponse,
  createMockedGetNationalToolsResponse,
} from '#shared/__mocks__/fixtures/tools.fixtures'
import {
  getAvailableToolsErrorHandler,
  getLocalToolsErrorHandler,
  getNationalToolsErrorHandler,
} from '#shared/__mocks__/msw/handlers/tools.handlers'
import { server } from '#shared/__mocks__/msw/server'
import { EToolType } from '#shared/api/avenir-esr'
import { usePaginatedTools } from '#shared/composables/use-paginated-tools/use-paginated-tools'
import { mountComposable } from '#shared/test-utils/mount-composable'
import { PageSizes } from '@avenirs-esr/avenirs-dsav'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { ref } from 'vue'

const unmounts: Array<() => void> = []

afterEach(() => {
  unmounts.splice(0).forEach(unmount => unmount())
  server.resetHandlers()
})

function mountUsePaginatedTools ({
  currentPage = 0,
  pageSize,
  type,
  previewMode = false,
  enabled,
}: {
  currentPage?: number
  pageSize?: number
  type?: EToolType
  previewMode?: boolean
  enabled?: boolean
} = {}) {
  const currentPageRef = ref(currentPage)
  const pageSizeRef = pageSize === undefined ? undefined : ref(pageSize)
  const typeRef = ref(type)
  const previewModeRef = ref(previewMode)
  const enabledRef = enabled === undefined ? undefined : ref(enabled)

  const { result, unmount } = mountComposable(() => usePaginatedTools({
    currentPageRef,
    pageSizeRef,
    typeRef,
    previewModeRef,
    enabledRef,
  }), { useTanstack: true })

  unmounts.push(unmount)

  return {
    ...result,
    currentPageRef,
    pageSizeRef,
    typeRef,
    previewModeRef,
    enabledRef,
  }
}

BddTest().given('a usePaginatedTools composable', () => {
  BddTest().when('the composable is mounted without a type', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools()
    })

    BddTest().then('it should expose the pagination handlers', () => {
      expect(typeof result.onUpdateCurrentPage).toBe('function')
      expect(typeof result.onUpdatePageSize).toBe('function')
    })

    BddTest().then('it should initialize the tools list', () => {
      expect(result.tools.value).toEqual([])
    })

    BddTest().then('it should return local tools and page info from the API', async () => {
      const expected = createMockedGetLocalToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
        type: undefined,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })

    BddTest().then('it should expose the fetching state and error', () => {
      expect(result.isFetching.value).toBeDefined()
      expect(result.error.value).toBeNull()
    })
  })

  BddTest().when('the type is NATIONAL', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({ type: EToolType.NATIONAL })
    })

    BddTest().then('it should return national tools', async () => {
      const expected = createMockedGetNationalToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the type is LOCAL', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({ type: EToolType.LOCAL })
    })

    BddTest().then('it should return local tools', async () => {
      const expected = createMockedGetLocalToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
        type: EToolType.LOCAL,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the type is REGIONAL', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({ type: EToolType.REGIONAL })
    })

    BddTest().then('it should return local tools filtered by the regional type', async () => {
      const expected = createMockedGetLocalToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
        type: EToolType.REGIONAL,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the preview mode is enabled', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({
        type: EToolType.LOCAL,
        previewMode: true,
      })
    })

    BddTest().then('it should return available tools and page info from the API', async () => {
      const expected = createMockedGetAvailableToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
        type: EToolType.LOCAL,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the current page changes', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools()
    })

    BddTest().then('it should request the selected page', async () => {
      await vi.waitFor(() => expect(result.pageInfo.value?.page).toBe(0))

      result.onUpdateCurrentPage(1)

      expect(result.currentPageRef.value).toBe(1)

      const expected = createMockedGetLocalToolsResponse({
        page: 1,
        pageSize: PageSizes.TWELVE,
        type: undefined,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the page size changes', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(async () => {
      result = mountUsePaginatedTools({ type: EToolType.NATIONAL })
      await vi.waitFor(() => expect(result.pageInfo.value?.page).toBe(0))
    })

    BddTest().then('it should request the selected page size and reset the current page', async () => {
      result.onUpdateCurrentPage(1)
      result.onUpdatePageSize(PageSizes.FOUR)

      await vi.waitFor(() => expect(result.currentPageRef.value).toBe(0))

      const expected = createMockedGetNationalToolsResponse({
        page: 0,
        pageSize: PageSizes.FOUR,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the type changes from NATIONAL to LOCAL', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({ type: EToolType.NATIONAL })
    })

    BddTest().then('it should request local tools of the selected type', async () => {
      await vi.waitFor(() => expect(result.pageInfo.value?.page).toBe(0))

      result.typeRef.value = EToolType.LOCAL

      const expected = createMockedGetLocalToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
        type: EToolType.LOCAL,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the type changes from LOCAL to NATIONAL', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({ type: EToolType.LOCAL })
    })

    BddTest().then('it should request national tools', async () => {
      await vi.waitFor(() => expect(result.pageInfo.value?.page).toBe(0))

      result.typeRef.value = EToolType.NATIONAL

      const expected = createMockedGetNationalToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the preview mode changes from disabled to enabled', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({ type: EToolType.LOCAL })
    })

    BddTest().then('it should request available tools', async () => {
      await vi.waitFor(() => expect(result.pageInfo.value?.page).toBe(0))

      result.previewModeRef.value = true

      const expected = createMockedGetAvailableToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
        type: EToolType.LOCAL,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the preview mode changes from enabled to disabled', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({
        type: EToolType.LOCAL,
        previewMode: true,
      })
    })

    BddTest().then('it should request local tools', async () => {
      await vi.waitFor(() => expect(result.pageInfo.value?.page).toBe(0))

      result.previewModeRef.value = false

      const expected = createMockedGetLocalToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
        type: EToolType.LOCAL,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('enabled is false', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({
        type: EToolType.NATIONAL,
        enabled: false,
      })
    })

    BddTest().then('it should not fetch tools', () => {
      expect(result.tools.value).toEqual([])
      expect(result.pageInfo.value).toBeUndefined()
      expect(result.isFetching.value).toBe(false)
      expect(result.error.value).toBeNull()
    })
  })

  BddTest().when('enabled changes from false to true', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({
        type: EToolType.NATIONAL,
        enabled: false,
      })
    })

    BddTest().then('it should fetch tools', async () => {
      result.enabledRef!.value = true

      const expected = createMockedGetNationalToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the API returns a national tools error', () => {
    BddTest().then('it should expose the error and return an empty list', async () => {
      server.use(getNationalToolsErrorHandler)

      const result = mountUsePaginatedTools({ type: EToolType.NATIONAL })

      await vi.waitFor(() => expect(result.error.value).not.toBeNull())
      expect(result.tools.value).toEqual([])
    })
  })

  BddTest().when('the API returns a local tools error', () => {
    BddTest().then('it should expose the error and return an empty list', async () => {
      server.use(getLocalToolsErrorHandler)

      const result = mountUsePaginatedTools({ type: EToolType.LOCAL })

      await vi.waitFor(() => expect(result.error.value).not.toBeNull())
      expect(result.tools.value).toEqual([])
    })
  })

  BddTest().when('the API returns an available tools error', () => {
    BddTest().then('it should expose the error and return an empty list', async () => {
      server.use(getAvailableToolsErrorHandler)

      const result = mountUsePaginatedTools({
        type: EToolType.LOCAL,
        previewMode: true,
      })

      await vi.waitFor(() => expect(result.error.value).not.toBeNull())
      expect(result.tools.value).toEqual([])
    })
  })

  BddTest().when('a new test runs after an API error', () => {
    BddTest().then('it should use the default handler again', async () => {
      const result = mountUsePaginatedTools()

      await vi.waitFor(() => {
        expect(result.tools.value).toHaveLength(PageSizes.TWELVE)
      })

      expect(result.error.value).toBeNull()
    })
  })

  BddTest().when('a custom pageSize is provided', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({ pageSize: 5 })
    })

    BddTest().then('it should use the provided pageSize in API params', async () => {
      const expected = createMockedGetLocalToolsResponse({
        page: 0,
        pageSize: 5,
        type: undefined,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('pageSize is omitted', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools()
    })

    BddTest().then('it should use PageSizes.TWELVE by default', async () => {
      const expected = createMockedGetLocalToolsResponse({
        page: 0,
        pageSize: PageSizes.TWELVE,
        type: undefined,
      }, 30)

      await vi.waitFor(() => {
        expect(result.tools.value).toEqual(expected.data)
        expect(result.pageInfo.value).toEqual(expected.page)
      })
    })
  })

  BddTest().when('the composable is initialized with a custom current page', () => {
    let result: ReturnType<typeof mountUsePaginatedTools>

    beforeEach(() => {
      result = mountUsePaginatedTools({
        type: EToolType.NATIONAL,
        currentPage: 2,
      })
    })

    BddTest().then('it should reset the current page on initialization due to immediate page size watch', () => {
      expect(result.currentPageRef.value).toBe(0)
    })
  })
})
