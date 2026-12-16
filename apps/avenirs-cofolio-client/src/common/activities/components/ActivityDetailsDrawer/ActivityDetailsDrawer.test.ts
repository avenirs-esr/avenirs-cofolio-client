import type { ActivityContentDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import { AvAccordionStub, AvSelectStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { DrawerStub, IconTitleCardContainerStub, QuerySuspenseStub } from '@avenirs-esr/shared'
import { EActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { nextTick } from 'vue'
import {
  mockedActivityContent,
  mockedActivityContentWithDatedSubActivities,
  mockedActivityContentWithSubActivities,
  mockedSubActivityContent,
  mockedSubActivityContentWithPeriod,
} from '@/__mocks__/fixtures/staffs/activities.fixtures'
import { createGetActivityContentErrorHandler } from '@/__mocks__/msw/handlers/staffs/activities.handlers'
import { server } from '@/__mocks__/msw/server'
import { ActivityDescriptionContentStub } from '@/common/activities/components/ActivityDescriptionContent/ActivityDescriptionContent.stub'
import ActivityDetailsDrawer from '@/common/activities/components/ActivityDetailsDrawer/ActivityDetailsDrawer.vue'
import { ActivityPeriodDisplayStub } from '@/common/activities/components/ActivityPeriodDisplay/ActivityPeriodDisplay.stub'
import { ActivityRecommendedCompletionContextsListStub } from '@/common/activities/components/ActivityRecommendedCompletionContextsList/ActivityRecommendedCompletionContextsList.stub'
import { ActivityResourcesListStub } from '@/common/components/interaction/lists/ActivityResourcesList/ActivityResourcesList.stub'

BddTest().given('the ActivityDetailsDrawer component', () => {
  let wrapper: VueWrapper<InstanceType<typeof ActivityDetailsDrawer>>

  const getDrawer = () => wrapper.findComponent(DrawerStub) as VueWrapper<InstanceType<typeof DrawerStub>>
  const stubs = {
    Drawer: DrawerStub,
    AvAccordion: AvAccordionStub,
    ActivityDescriptionContent: ActivityDescriptionContentStub,
    ActivityRecommendedCompletionContextsList: ActivityRecommendedCompletionContextsListStub,
    AvSelect: AvSelectStub,
    QuerySuspense: QuerySuspenseStub,
    ActivityPeriodDisplay: ActivityPeriodDisplayStub,
    IconTitleCardContainer: IconTitleCardContainerStub,
    ActivityResourcesList: ActivityResourcesListStub,
  }

  const subActivities = mockedActivityContentWithSubActivities.subActivities
  const subActivityAccordionSelector = '[data-testid="activity-details-drawer-sub-activity-accordion"]'
  const subActivityDetailsSelector = '[data-testid="activity-details-drawer-sub-activity-details"]'

  const getSubActivityAccordion = () => wrapper.find(subActivityAccordionSelector)
  const getSubActivitySelect = () => wrapper.findComponent(AvSelectStub)

  function mountWithSubActivities (props: Partial<{
    show: boolean
    activity: ActivityContentDTO
  }> = {}) {
    wrapper = mountComponent(ActivityDetailsDrawer, {
      props: {
        show: true,
        activity: mockedActivityContentWithSubActivities,
        ...props,
      },
      global: { stubs },
    })
  }

  beforeEach(() => {
    vi.clearAllMocks()

    wrapper = mountComponent(ActivityDetailsDrawer, {
      props: {
        show: true,
        activity: mockedActivityContent,
      },
      global: { stubs },
    })
  })

  BddTest().when('the drawer is mounted with show=true', () => {
    BddTest().then('it should render Drawer with show=true', () => {
      const drawer = getDrawer()
      expect(drawer.exists()).toBe(true)
      expect(drawer.props('show')).toBe(true)
    })

    BddTest().then('it should render the activity title', () => {
      const title = wrapper.find('[data-testid="activity-details-drawer-title"]')
      expect(title.exists()).toBe(true)
      expect(title.text()).toBe(mockedActivityContent.title)
    })

    BddTest().then('it should render the consign accordion with the activity description', () => {
      const accordion = wrapper.find('[data-testid="activity-details-drawer-consign-accordion"]')
      expect(accordion.exists()).toBe(true)

      const description = wrapper.findComponent(ActivityDescriptionContentStub)
      expect(description.exists()).toBe(true)
      expect(description.props('description')).toBe(mockedActivityContent.description)
    })

    BddTest().then('it should render the context accordion with the recommended completion contexts', () => {
      const accordion = wrapper.find('[data-testid="activity-details-drawer-context-accordion"]')
      expect(accordion.exists()).toBe(true)

      const contextsList = wrapper.findComponent(ActivityRecommendedCompletionContextsListStub)
      expect(contextsList.exists()).toBe(true)
      expect(contextsList.props('recommendedCompletionContexts')).toBe(mockedActivityContent.recommendedCompletionContexts)
    })

    BddTest().then('it should not render the sub-activity accordion when the activity has no sub-activity', () => {
      expect(getSubActivityAccordion().exists()).toBe(false)
      expect(getSubActivitySelect().exists()).toBe(false)
    })
  })

  BddTest().when('the activity has sub-activities', () => {
    beforeEach(() => {
      mountWithSubActivities()
    })

    BddTest().then('it should render the sub-activity accordion with the sub-activity title and icon', () => {
      const accordion = wrapper.findAllComponents(AvAccordionStub)
        .find(component => component.attributes('data-testid') === 'activity-details-drawer-sub-activity-accordion')

      expect(accordion?.exists()).toBe(true)
      expect(accordion?.props('title')).toBe('Sous-activité')
      expect(accordion?.props('icon')).toBeDefined()
    })

    BddTest().then('it should render a full width sub-activity select with the sub-activity titles in order', () => {
      const select = getSubActivitySelect()

      expect(select.exists()).toBe(true)
      expect(select.props('label')).toBe('Sélectionner une sous-activité')
      expect(select.props('width')).toBe('100%')
      expect(select.props('options')).toEqual(subActivities.map(({ id, title }) => ({ value: id, label: title })))
    })

    BddTest().then('it should select the first sub-activity by default', () => {
      expect(getSubActivitySelect().props('modelValue')).toEqual({ value: subActivities[0].id, label: subActivities[0].title })
    })

    BddTest().then('it should display the loading state while the selected sub-activity is loading', () => {
      expect(getSubActivityAccordion().find('[data-testid="query-suspense-loading"]').exists()).toBe(true)
      expect(wrapper.find(subActivityDetailsSelector).exists()).toBe(false)
    })

    BddTest().and('the selected sub-activity is loaded', () => {
      beforeEach(async () => {
        await flushPromises()
      })

      BddTest().then('it should render the sub-activity title', async () => {
        await vi.waitFor(() => {
          expect(wrapper.find('[data-testid="activity-details-drawer-sub-activity-title"]').text()).toBe(mockedSubActivityContent.title)
        })
      })

      BddTest().then('it should render the sub-activity consign and context accordions', async () => {
        await vi.waitFor(() => {
          expect(wrapper.find(subActivityDetailsSelector).exists()).toBe(true)
        })

        expect(wrapper.find('[data-testid="activity-details-drawer-sub-activity-consign-accordion"]').exists()).toBe(true)
        expect(wrapper.find('[data-testid="activity-details-drawer-sub-activity-context-accordion"]').exists()).toBe(true)

        const descriptions = wrapper.findAllComponents(ActivityDescriptionContentStub)
        expect(descriptions).toHaveLength(2)
        expect(descriptions[1].props('description')).toBe(mockedSubActivityContent.description)

        const contextsLists = wrapper.findAllComponents(ActivityRecommendedCompletionContextsListStub)
        expect(contextsLists).toHaveLength(2)
        expect(contextsLists[1].props('recommendedCompletionContexts')).toEqual(mockedSubActivityContent.recommendedCompletionContexts)
      })

      BddTest().then('it should not render the period when the sub-activity has no dates', async () => {
        await vi.waitFor(() => {
          expect(wrapper.find(subActivityDetailsSelector).exists()).toBe(true)
        })
        expect(wrapper.findComponent(ActivityPeriodDisplayStub).exists()).toBe(false)
      })

      BddTest().then('it should not render the resources when the sub-activity has none', () => {
        expect(wrapper.find('[data-testid="activity-details-drawer-sub-activity-resources"]').exists()).toBe(false)
        expect(wrapper.findComponent(ActivityResourcesListStub).exists()).toBe(false)
      })
    })

    BddTest().and('another sub-activity is selected in the select', () => {
      beforeEach(async () => {
        getSubActivitySelect().vm.$emit('update:modelValue', { value: subActivities[2].id, label: subActivities[2].title })
        await nextTick()
      })

      BddTest().then('it should select the new sub-activity', () => {
        expect(getSubActivitySelect().props('modelValue')).toEqual({ value: subActivities[2].id, label: subActivities[2].title })
      })
    })

    BddTest().and('the activity changes to one that does not contain the selected sub-activity', () => {
      const otherSubActivity = { id: 'other-sub-activity', title: 'Autre sous-activité', publishable: true }

      beforeEach(async () => {
        await wrapper.setProps({ activity: { ...mockedActivityContent, subActivities: [otherSubActivity] } })
      })

      BddTest().then('it should select the first sub-activity of the new activity', () => {
        expect(getSubActivitySelect().props('modelValue')).toEqual({ value: otherSubActivity.id, label: otherSubActivity.title })
      })
    })
  })

  BddTest().when('the activity has sub-activities and the drawer is hidden', () => {
    beforeEach(async () => {
      mountWithSubActivities({ show: false })
      await flushPromises()
    })

    BddTest().then('it should not load the selected sub-activity', () => {
      expect(getSubActivityAccordion().find('[data-testid="query-suspense-loading"]').exists()).toBe(false)
      expect(wrapper.find(subActivityDetailsSelector).exists()).toBe(false)
    })
  })

  BddTest().when('the selected sub-activity failed to load', () => {
    beforeEach(async () => {
      server.use(createGetActivityContentErrorHandler(EActivityStatus.PUBLISHED, subActivities[0].id))
      mountWithSubActivities()
      await flushPromises()
    })

    BddTest().then('it should display the error state in the sub-activity accordion', async () => {
      await vi.waitFor(() => {
        expect(getSubActivityAccordion().find('[data-testid="query-suspense-error"]').exists()).toBe(true)
      })
      expect(wrapper.find(subActivityDetailsSelector).exists()).toBe(false)
    })
  })

  BddTest().when('the selected sub-activity has a period', () => {
    beforeEach(async () => {
      mountWithSubActivities({ activity: mockedActivityContentWithDatedSubActivities })
      getSubActivitySelect().vm.$emit('update:modelValue', { value: mockedSubActivityContentWithPeriod.id, label: mockedSubActivityContentWithPeriod.title })
      await flushPromises()
    })

    BddTest().then('it should render the sub-activity period', async () => {
      await vi.waitFor(() => {
        expect(wrapper.findComponent(ActivityPeriodDisplayStub).exists()).toBe(true)
      })

      const period = wrapper.findComponent(ActivityPeriodDisplayStub)
      expect(period.props('startDate')).toBe(mockedSubActivityContentWithPeriod.startDate)
      expect(period.props('endDate')).toBe(mockedSubActivityContentWithPeriod.endDate)
    })
  })

  BddTest().when('the drawer is mounted with show=false', () => {
    beforeEach(() => {
      wrapper = mountComponent(ActivityDetailsDrawer, {
        props: {
          show: false,
          activity: mockedActivityContent,
        },
        global: { stubs },
      })
    })

    BddTest().then('it should pass show=false to Drawer', () => {
      const drawer = getDrawer()
      expect(drawer.props('show')).toBe(false)
    })
  })

  BddTest().when('escape is pressed on the drawer', () => {
    beforeEach(() => {
      const drawer = getDrawer()
      drawer.vm.$emit('close')
    })

    BddTest().then('it should emit close', async () => {
      await vi.waitFor(() => {
        expect(wrapper.emitted('close')).toBeTruthy()
      })
    })
  })

  BddTest().when('the drawer is rendered', () => {
    BddTest().then('it should pass the close label to the drawer footer', () => {
      expect(wrapper.findComponent(DrawerStub).props('confirmCancelProps')).toEqual({ cancelLabel: 'Fermer' })
    })

    BddTest().then('it should enable close on click outside', () => {
      expect(wrapper.findComponent(DrawerStub).props('closeOnClickOutside')).toBe(true)
    })
  })
})
