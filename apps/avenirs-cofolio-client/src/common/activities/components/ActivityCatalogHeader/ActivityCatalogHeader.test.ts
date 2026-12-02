import type { VueWrapper } from '@vue/test-utils'
import type { MaybeRefOrGetter } from 'vue'
import { AvIconTextStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { CardStub } from '@avenirs-esr/shared'
import { EActivityThematic, EDeclaredActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import { toValue } from 'vue'
import { mockedActivityDetail, mockedSubscribedActivityDetail } from '@/__mocks__/fixtures/student/activities.fixtures'
import { ActivityThematicBadgeStub } from '@/common/activities/badges/ActivityThematicBadge/ActivityThematicBadge.stub'
import { DeclaredActivityStatusBadgeStub } from '@/common/activities/badges/DeclaredActivityStatusBadge/DeclaredActivityStatusBadge.stub'
import ActivityCatalogHeader from '@/common/activities/components/ActivityCatalogHeader/ActivityCatalogHeader.vue'

const mockBannerUrl = ref<string>()
const mockUseStorageImage = vi.fn()

vi.mock('@avenirs-esr/shared', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/shared')>()
  return {
    ...actual,
    useStorageImage: (fileId: MaybeRefOrGetter<string | undefined>, defaultPicture?: 'profile' | 'cover' | 'none',) => {
      mockUseStorageImage(toValue(fileId), defaultPicture)
      return { url: computed(() => mockBannerUrl.value) }
    },
  }
})

BddTest().given('an activity catalog banner', () => {
  let wrapper: VueWrapper<InstanceType<typeof ActivityCatalogHeader>>

  const stubs = {
    Card: CardStub,
    AvIconText: AvIconTextStub,
    ActivityThematicBadge: ActivityThematicBadgeStub,
    DeclaredActivityStatusBadge: DeclaredActivityStatusBadgeStub,
  }

  beforeEach(() => {
    mockBannerUrl.value = 'blob:http://localhost/banner'
    mockUseStorageImage.mockClear()
  })

  BddTest().when('the component is mounted with a banner and subscribed declared activity', () => {
    beforeEach(() => {
      wrapper = mount(ActivityCatalogHeader, {
        props: {
          title: mockedSubscribedActivityDetail.title,
          thematic: mockedSubscribedActivityDetail.thematic,
          banner: mockedSubscribedActivityDetail.banner,
          declaredActivityStatus: mockedSubscribedActivityDetail.subscribedDeclaredActivityStatus,
        },
        global: { stubs },
      })
    })

    BddTest().then('it should render the banner image with correct src', () => {
      const bannerImage = wrapper.find('[data-testid="activity-banner"]')
      expect(bannerImage.exists()).toBe(true)
      expect(bannerImage.attributes('src')).toBe('blob:http://localhost/banner')
    })

    BddTest().then('it should render the banner image with correct alt', () => {
      const bannerImage = wrapper.find('[data-testid="activity-banner"]')
      expect(bannerImage.attributes('alt')).toBe(mockedSubscribedActivityDetail.banner!.fileName)
    })

    BddTest().then('it should render the activity title', () => {
      const title = wrapper.findComponent(AvIconTextStub)
      expect(title.exists()).toBe(true)
      expect(title.props('text')).toBe(mockedSubscribedActivityDetail.title)
    })

    BddTest().then('it should render the activity thematic badge', () => {
      const badge = wrapper.findComponent(ActivityThematicBadgeStub)
      expect(badge.exists()).toBe(true)
      expect(badge.props('thematic')).toBe(mockedSubscribedActivityDetail.thematic)
    })

    BddTest().then('it should render the declared activity status badge with SUBSCRIBED status', () => {
      const badge = wrapper.findComponent(DeclaredActivityStatusBadgeStub)
      expect(badge.exists()).toBe(true)
      expect(badge.props('status')).toBe(EDeclaredActivityStatus.SUBSCRIBED)
    })
  })

  BddTest().when('the component is mounted with a banner without a file name', () => {
    beforeEach(() => {
      mockBannerUrl.value = 'blob:http://localhost/default-cover'

      wrapper = mount(ActivityCatalogHeader, {
        props: {
          title: mockedSubscribedActivityDetail.title,
          thematic: mockedSubscribedActivityDetail.thematic,
          banner: { ...mockedSubscribedActivityDetail.banner!, fileName: '' },
          declaredActivityStatus: mockedSubscribedActivityDetail.subscribedDeclaredActivityStatus,
        },
        global: { stubs },
      })
    })

    BddTest().then('it should load the default cover picture without a file identifier', () => {
      expect(mockUseStorageImage).toHaveBeenCalledWith(undefined, 'none')
    })

    BddTest().then('it should still render the banner image with the resolved default URL', () => {
      const bannerImage = wrapper.find('[data-testid="activity-banner"]')
      expect(bannerImage.exists()).toBe(true)
      expect(bannerImage.attributes('src')).toBe('blob:http://localhost/default-cover')
    })
  })

  BddTest().when('the component is mounted with an unsubscribed declared activity status', () => {
    beforeEach(() => {
      wrapper = mount(ActivityCatalogHeader, {
        props: {
          title: mockedActivityDetail.title,
          thematic: mockedActivityDetail.thematic,
          declaredActivityStatus: EDeclaredActivityStatus.UNSUBSCRIBED,
        },
        global: { stubs },
      })
    })

    BddTest().then('it should render the declared activity status badge with UNSUBSCRIBED status', () => {
      const badge = wrapper.findComponent(DeclaredActivityStatusBadgeStub)
      expect(badge.exists()).toBe(true)
      expect(badge.props('status')).toBe(EDeclaredActivityStatus.UNSUBSCRIBED)
    })
  })

  BddTest().when('the component is mounted without a banner', () => {
    beforeEach(() => {
      mockBannerUrl.value = undefined
      wrapper = mount(ActivityCatalogHeader, {
        props: {
          title: mockedActivityDetail.title,
          thematic: mockedActivityDetail.thematic,
        },
        global: { stubs },
      })
    })

    BddTest().then('it should render the activity title', () => {
      const title = wrapper.findComponent(AvIconTextStub)
      expect(title.exists()).toBe(true)
      expect(title.props('text')).toBe(mockedActivityDetail.title)
    })

    BddTest().then('it should render the activity thematic badge', () => {
      const badge = wrapper.findComponent(ActivityThematicBadgeStub)
      expect(badge.exists()).toBe(true)
      expect(badge.props('thematic')).toBe(EActivityThematic.SELF_KNOWLEDGE)
    })

    BddTest().then('it should not render the banner image', () => {
      expect(wrapper.find('[data-testid="activity-banner"]').exists()).toBe(false)
    })
  })

  BddTest().when('the component is mounted with a banner but without a declared activity status', () => {
    beforeEach(() => {
      wrapper = mount(ActivityCatalogHeader, {
        props: {
          title: mockedActivityDetail.title,
          thematic: mockedActivityDetail.thematic,
          banner: mockedActivityDetail.banner,
        },
        global: { stubs },
      })
    })

    BddTest().then('it should render the banner image', () => {
      expect(wrapper.find('[data-testid="activity-banner"]').exists()).toBe(true)
    })

    BddTest().then('it should not render the declared activity status badge', () => {
      expect(wrapper.findComponent(DeclaredActivityStatusBadgeStub).exists()).toBe(false)
    })
  })
})
