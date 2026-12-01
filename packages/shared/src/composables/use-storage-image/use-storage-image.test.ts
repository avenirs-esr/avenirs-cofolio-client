import { useStorageImage } from '#shared/composables/use-storage-image/use-storage-image'
import { mountComposable } from '#shared/test-utils/mount-composable'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { nextTick, ref, shallowRef } from 'vue'

const mockFile = shallowRef<Blob>()
const mockBackOfficeFile = shallowRef<Blob>()
const mockDefaultProfile = shallowRef<Blob>()
const mockDefaultCover = shallowRef<Blob>()

function enabledOf (mock: ReturnType<typeof vi.fn>) {
  const args = mock.mock.calls.at(-1)
  return args?.at(-1)?.query.enabled.value
}

const { mockGetFile, mockGetProfile, mockGetCover, mockGetBackOfficeFile } = vi.hoisted(() => ({
  mockGetFile: vi.fn(),
  mockGetBackOfficeFile: vi.fn(),
  mockGetProfile: vi.fn(),
  mockGetCover: vi.fn(),
}))

vi.mock('@avenirs-esr/shared/api/avenir-esr', async importOriginal => ({
  ...await importOriginal<typeof import('@avenirs-esr/shared/api/avenir-esr')>(),
  useGetResourceByFileId: (...args: unknown[]) => {
    mockGetFile(...args)
    return { data: mockFile }
  },
  useGetResourceByFileId1: (...args: unknown[]) => {
    mockGetBackOfficeFile(...args)
    return { data: mockBackOfficeFile }
  },
  useGetDefaultProfilePicture: (...args: unknown[]) => {
    mockGetProfile(...args)
    return { data: mockDefaultProfile }
  },
  useGetDefaultCoverPicture: (...args: unknown[]) => {
    mockGetCover(...args)
    return { data: mockDefaultCover }
  },
}))

BddTest().given('a useStorageImage composable', () => {
  let objectUrlCount = 0

  const createObjectURL = vi.fn(() => `blob:mock-${objectUrlCount++}`)
  const revokeObjectURL = vi.fn()
  const unmounts: Array<() => void> = []

  const mount = (...args: Parameters<typeof useStorageImage>) => {
    const mounted = mountComposable(() => useStorageImage(...args), {})
    unmounts.push(mounted.unmount)
    return mounted
  }

  beforeEach(() => {
    vi.clearAllMocks()
    objectUrlCount = 0

    mockFile.value = undefined
    mockBackOfficeFile.value = undefined
    mockDefaultProfile.value = undefined
    mockDefaultCover.value = undefined

    window.URL.createObjectURL = createObjectURL
    window.URL.revokeObjectURL = revokeObjectURL
  })

  afterEach(() => {
    unmounts.splice(0).forEach(unmount => unmount())
  })

  BddTest().when('a fileId is provided', () => {
    BddTest().then('it should enable the file query only and expose the file url', () => {
      mockFile.value = new Blob(['file'])

      const { result } = mount('file-id', 'profile')

      expect(enabledOf(mockGetFile)).toBe(true)
      expect(enabledOf(mockGetBackOfficeFile)).toBe(false)
      expect(enabledOf(mockGetProfile)).toBe(false)
      expect(enabledOf(mockGetCover)).toBe(false)
      expect(result.url.value).toBe('blob:mock-0')
    })
  })

  BddTest().when('a fileId is provided with the back-office scope', () => {
    BddTest().then('it should enable the back-office file query only and expose the file url', () => {
      mockBackOfficeFile.value = new Blob(['back-office-file'])
      const { result } = mount('file-id', 'none', 'back-office')
      expect(enabledOf(mockGetFile)).toBe(false)
      expect(enabledOf(mockGetBackOfficeFile)).toBe(true)
      expect(enabledOf(mockGetProfile)).toBe(false)
      expect(enabledOf(mockGetCover)).toBe(false)
      expect(result.url.value).toBe('blob:mock-0')
    })
  })

  BddTest().when('no fileId is provided with the profile default', () => {
    BddTest().then('it should enable the default profile query and expose its url', () => {
      mockDefaultProfile.value = new Blob(['profile'])

      const { result } = mount(undefined, 'profile')

      expect(enabledOf(mockGetFile)).toBe(false)
      expect(enabledOf(mockGetBackOfficeFile)).toBe(false)
      expect(enabledOf(mockGetProfile)).toBe(true)
      expect(enabledOf(mockGetCover)).toBe(false)
      expect(result.url.value).toBe('blob:mock-0')
    })
  })

  BddTest().when('no fileId is provided with the cover default', () => {
    BddTest().then('it should enable the default cover query and expose its url', () => {
      mockDefaultCover.value = new Blob(['cover'])

      const { result } = mount(undefined, 'cover')

      expect(enabledOf(mockGetFile)).toBe(false)
      expect(enabledOf(mockGetBackOfficeFile)).toBe(false)
      expect(enabledOf(mockGetProfile)).toBe(false)
      expect(enabledOf(mockGetCover)).toBe(true)
      expect(result.url.value).toBe('blob:mock-0')
    })
  })

  BddTest().when('no fileId and no default picture are provided', () => {
    BddTest().then('it should not enable any query and expose no url', () => {
      const { result } = mount(undefined)

      expect(enabledOf(mockGetFile)).toBe(false)
      expect(enabledOf(mockGetBackOfficeFile)).toBe(false)
      expect(enabledOf(mockGetProfile)).toBe(false)
      expect(enabledOf(mockGetCover)).toBe(false)
      expect(result.url.value).toBeUndefined()
      expect(createObjectURL).not.toHaveBeenCalled()
    })
  })

  BddTest().when('no fileId is provided with the none default', () => {
    BddTest().then('it should not enable any query and expose no url', () => {
      const { result } = mount(undefined, 'none')

      expect(enabledOf(mockGetFile)).toBe(false)
      expect(enabledOf(mockGetBackOfficeFile)).toBe(false)
      expect(enabledOf(mockGetProfile)).toBe(false)
      expect(enabledOf(mockGetCover)).toBe(false)
      expect(result.url.value).toBeUndefined()
      expect(createObjectURL).not.toHaveBeenCalled()
    })
  })

  BddTest().when('the fileId changes', () => {
    BddTest().then('it should reactively enable and disable the corresponding queries', async () => {
      const fileId = ref<string>()

      mount(fileId, 'cover')

      expect(enabledOf(mockGetFile)).toBe(false)
      expect(enabledOf(mockGetCover)).toBe(true)

      fileId.value = 'file-id'
      await nextTick()

      expect(enabledOf(mockGetFile)).toBe(true)
      expect(enabledOf(mockGetBackOfficeFile)).toBe(false)
      expect(enabledOf(mockGetProfile)).toBe(false)
      expect(enabledOf(mockGetCover)).toBe(false)

      fileId.value = undefined
      await nextTick()

      expect(enabledOf(mockGetFile)).toBe(false)
      expect(enabledOf(mockGetCover)).toBe(true)
    })
  })

  BddTest().when('the fileId changes with the back-office scope', () => {
    BddTest().then('it should reactively enable and disable the back-office query only', async () => {
      const fileId = ref<string>()

      mount(fileId, 'none', 'back-office')

      expect(enabledOf(mockGetFile)).toBe(false)
      expect(enabledOf(mockGetBackOfficeFile)).toBe(false)

      fileId.value = 'file-id'
      await nextTick()

      expect(enabledOf(mockGetFile)).toBe(false)
      expect(enabledOf(mockGetBackOfficeFile)).toBe(true)

      fileId.value = undefined
      await nextTick()

      expect(enabledOf(mockGetFile)).toBe(false)
      expect(enabledOf(mockGetBackOfficeFile)).toBe(false)
    })
  })

  BddTest().when('the blob changes', () => {
    BddTest().then('it should revoke the previous url and create a new one', async () => {
      mockFile.value = new Blob(['a'])

      const { result } = mount('file-id')

      expect(createObjectURL).toHaveBeenCalledTimes(1)
      expect(result.url.value).toBe('blob:mock-0')

      mockFile.value = new Blob(['b'])
      await nextTick()

      expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-0')
      expect(createObjectURL).toHaveBeenCalledTimes(2)
      expect(result.url.value).toBe('blob:mock-1')
    })

    BddTest().then('it should revoke the previous url and expose no url when the blob becomes unavailable', async () => {
      mockFile.value = new Blob(['file'])

      const { result } = mount('file-id')

      mockFile.value = undefined
      await nextTick()

      expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-0')
      expect(result.url.value).toBeUndefined()
      expect(createObjectURL).toHaveBeenCalledTimes(1)
    })
  })

  BddTest().when('the component is unmounted', () => {
    BddTest().then('it should revoke the current url', () => {
      mockFile.value = new Blob(['file'])

      const { unmount } = mount('file-id')

      unmount()

      expect(revokeObjectURL).toHaveBeenCalledWith('blob:mock-0')
    })
  })
})
