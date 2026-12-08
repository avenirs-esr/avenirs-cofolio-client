import type { FileDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import type { MaybeRefOrGetter } from 'vue'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { beforeEach, expect, vi } from 'vitest'
import { toValue } from 'vue'
import { mockedActivityDetail } from '@/__mocks__/fixtures/student/activities.fixtures'
import ActivityBanner from '@/common/activities/components/base/ActivityBanner/ActivityBanner.vue'

const mockBannerUrl = ref<string>()
const mockUseStorageImage = vi.fn()

vi.mock('@avenirs-esr/shared', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/shared')>()
  return {
    ...actual,
    useStorageImage: (fileId: MaybeRefOrGetter<string | undefined>) => {
      mockUseStorageImage(toValue(fileId))

      return { url: computed(() => mockBannerUrl.value) }
    },
  }
})

BddTest().given('an activity banner', () => {
  let wrapper: VueWrapper<InstanceType<typeof ActivityBanner>>

  const banner = mockedActivityDetail.banner as FileDTO

  const mountWith = (banner?: FileDTO) => {
    wrapper = mountComponent(ActivityBanner, {
      props: { banner },
    })
  }

  beforeEach(() => {
    mockBannerUrl.value = 'blob:http://localhost/banner'
    mockUseStorageImage.mockClear()
  })

  BddTest().when('the component is mounted with a banner', () => {
    beforeEach(() => {
      mountWith(banner)
    })

    BddTest().then('it should load the image using the banner identifier', () => {
      expect(mockUseStorageImage).toHaveBeenCalledWith(banner.id)
    })

    BddTest().then('it should render the image with its resolved URL and alternative text', () => {
      const bannerImage = wrapper.get('[data-testid="activity-banner"]')

      expect(bannerImage.attributes('src')).toBe('blob:http://localhost/banner')
      expect(bannerImage.attributes('alt')).toBe('Image décorative de l\'activité')
    })

    BddTest().then('it should not render the gradient', () => {
      expect(wrapper.find('[data-testid="activity-gradient"]').exists()).toBe(false)
    })
  })

  BddTest().when('the component is mounted with a banner without file name', () => {
    beforeEach(() => {
      mountWith({ ...banner, fileName: '' })
    })

    BddTest().then('it should load the image without a banner identifier', () => {
      expect(mockUseStorageImage).toHaveBeenCalledWith(undefined)
    })
  })

  BddTest().when('the component is mounted without a banner', () => {
    beforeEach(() => {
      mountWith()
    })

    BddTest().then('it should load the image without a banner identifier', () => {
      expect(mockUseStorageImage).toHaveBeenCalledWith(undefined)
    })
  })

  BddTest().when('the image URL is unavailable', () => {
    beforeEach(() => {
      mockBannerUrl.value = undefined
      mountWith(banner)
    })

    BddTest().then('it should render the gradient instead of the image', () => {
      expect(wrapper.find('[data-testid="activity-gradient"]').exists()).toBe(true)
      expect(wrapper.find('[data-testid="activity-banner"]').exists()).toBe(false)
    })
  })
})
