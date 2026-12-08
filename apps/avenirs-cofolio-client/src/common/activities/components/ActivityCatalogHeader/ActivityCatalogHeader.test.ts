import type { VueWrapper } from '@vue/test-utils'
import { AvIconTextStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EActivityThematic, EDeclaredActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import { mockedActivityDetail, mockedSubscribedActivityDetail } from '@/__mocks__/fixtures/student/activities.fixtures'
import { ActivityThematicBadgeStub } from '@/common/activities/badges/ActivityThematicBadge/ActivityThematicBadge.stub'
import { DeclaredActivityStatusBadgeStub } from '@/common/activities/badges/DeclaredActivityStatusBadge/DeclaredActivityStatusBadge.stub'
import ActivityCatalogHeader from '@/common/activities/components/ActivityCatalogHeader/ActivityCatalogHeader.vue'
import { ActivityBannerStub } from '@/common/activities/components/base/ActivityBanner/ActivityBanner.stub'

BddTest().given('an activity catalog header', () => {
  let wrapper: VueWrapper<InstanceType<typeof ActivityCatalogHeader>>

  const stubs = {
    ActivityBanner: ActivityBannerStub,
    AvIconText: AvIconTextStub,
    ActivityThematicBadge: ActivityThematicBadgeStub,
    DeclaredActivityStatusBadge: DeclaredActivityStatusBadgeStub,
  }

  BddTest().when('the component is mounted with a subscribed declared activity', () => {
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

    BddTest().then('it should render the activity banner with the activity banner file', () => {
      const banner = wrapper.findComponent(ActivityBannerStub)
      expect(banner.exists()).toBe(true)
      expect(banner.props('banner')).toEqual(mockedSubscribedActivityDetail.banner)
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

  BddTest().when('the component is mounted without a declared activity status', () => {
    beforeEach(() => {
      wrapper = mount(ActivityCatalogHeader, {
        props: {
          title: mockedActivityDetail.title,
          thematic: mockedActivityDetail.thematic,
        },
        global: { stubs },
      })
    })

    BddTest().then('it should render the activity banner', () => {
      expect(wrapper.findComponent(ActivityBannerStub).exists()).toBe(true)
    })

    BddTest().then('it should render the activity thematic badge', () => {
      const badge = wrapper.findComponent(ActivityThematicBadgeStub)
      expect(badge.exists()).toBe(true)
      expect(badge.props('thematic')).toBe(EActivityThematic.SELF_KNOWLEDGE)
    })

    BddTest().then('it should not render the declared activity status badge', () => {
      expect(wrapper.findComponent(DeclaredActivityStatusBadgeStub).exists()).toBe(false)
    })
  })
})
