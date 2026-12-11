import type { VueWrapper } from '@vue/test-utils'
import { AvButtonStub, AvIconTextStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { PageTitleStub, QuerySuspenseStub } from '@avenirs-esr/shared'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import { mockedFeedbackDetailsWithAssociations, mockedFeedbackDetailsWithSubAssociations } from '@/__mocks__/fixtures/staffs/feedbacks.fixtures'
import { ActivityDetailsDrawerStub } from '@/common/activities/components/ActivityDetailsDrawer/ActivityDetailsDrawer.stub'
import { ROUTES } from '@/common/constants/route-names'
import { StudentPerspectiveCardStub } from '@/features/staff/feedbacks/components/cards/StudentPerspectiveCard/StudentPerspectiveCard.stub'
import ActivityFeedbackDetailsView from '@/features/staff/feedbacks/views/ActivityFeedbackDetailsView/ActivityFeedbackDetailsView.vue'
import { FeedbackManagementFloatingPanelStub } from '@/features/staff/feedbacks/views/ActivityFeedbackDetailsView/components/overlays/FeedbackManagementFloatingPanel/FeedbackManagementFloatingPanel.stub'
import { ActivityFeedbackStudentSelectStub } from '@/features/staff/feedbacks/views/ActivityFeedbackDetailsView/components/selects/ActivityFeedbackStudentSelect/ActivityFeedbackStudentSelect.stub'
import {
  AssociatedElementSummaryCardStub
} from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/AssociatedElementSummaryCard/AssociatedElementSummaryCard.stub'

const route = reactive<{ name: string, path: string, params: { feedbackId: string } }>({
  name: ROUTES.STAFF.STUDENT_TRACKING.ACTIVITY_FEEDBACK.name,
  path: ROUTES.STAFF.STUDENT_TRACKING.ACTIVITY_FEEDBACK.path,
  params: { feedbackId: 'feedback-1' },
})

vi.mock('vue-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue-router')>()
  return {
    ...actual,
    useRoute: () => route,
  }
})

BddTest().given('an activity feedback details view', () => {
  let wrapper: VueWrapper<InstanceType<typeof ActivityFeedbackDetailsView>>

  const stubs = {
    AvButton: AvButtonStub,
    AvIconText: AvIconTextStub,
    PageTitle: PageTitleStub,
    QuerySuspense: QuerySuspenseStub,
    ActivityFeedbackStudentSelect: ActivityFeedbackStudentSelectStub,
    ActivityDetailsDrawer: ActivityDetailsDrawerStub,
    FeedbackManagementFloatingPanel: FeedbackManagementFloatingPanelStub,
    StudentPerspectiveCard: StudentPerspectiveCardStub,
    AssociatedElementSummaryCard: AssociatedElementSummaryCardStub,
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted with a feedback id corresponding to non submitted feedback', () => {
    beforeEach(async () => {
      route.path = ROUTES.STAFF.STUDENT_TRACKING.ACTIVITY_FEEDBACK.path.replace(':feedbackId', 'feedback-1')
      route.params = { feedbackId: 'feedback-1' }

      wrapper = mountComponent(ActivityFeedbackDetailsView, {
        props: { feedbackId: 'feedback-1' },
        global: { stubs },
      })

      await flushPromises()
    })

    BddTest().then('it should render the page title', () => {
      expect(wrapper.findComponent(PageTitleStub).exists()).toBe(true)
    })

    BddTest().then('it should render the page sub title', () => {
      expect(wrapper.find('[data-testid="page-sub-title"]').exists()).toBe(true)
    })

    BddTest().then('it should render the see activity button', () => {
      expect(wrapper.find('[data-testid="see-activity"]').exists()).toBe(true)
    })

    BddTest().then('it should render the activity details drawer', () => {
      expect(wrapper.findComponent(ActivityDetailsDrawerStub).exists()).toBe(true)
    })

    BddTest().then('it should not show the activity details drawer by default', () => {
      expect(wrapper.findComponent(ActivityDetailsDrawerStub).props('show')).toBe(false)
    })

    BddTest().and('the see activity button is clicked', () => {
      beforeEach(async () => {
        await wrapper.find('[data-testid="see-activity"]').trigger('click')
        await wrapper.vm.$nextTick()
      })

      BddTest().then('it should show the activity details drawer', () => {
        expect(wrapper.findComponent(ActivityDetailsDrawerStub).props('show')).toBe(true)
      })

      BddTest().and('the drawer emits close', () => {
        beforeEach(async () => {
          await wrapper.findComponent(ActivityDetailsDrawerStub).vm.$emit('close')
          await wrapper.vm.$nextTick()
        })

        BddTest().then('it should hide the activity details drawer', () => {
          expect(wrapper.findComponent(ActivityDetailsDrawerStub).props('show')).toBe(false)
        })
      })
    })

    BddTest().then('it should render query suspense wrappers', () => {
      expect(wrapper.findAllComponents(QuerySuspenseStub)).toHaveLength(4)
    })

    BddTest().then('it should render the learner select', () => {
      expect(wrapper.findComponent(ActivityFeedbackStudentSelectStub).exists()).toBe(true)
    })

    BddTest().then('it should pass the feedbacks to the learner select', () => {
      const studentSelect = wrapper.findComponent(ActivityFeedbackStudentSelectStub)

      expect(studentSelect.props('feedbacks')).toBeDefined()
    })

    BddTest().then('it should render the learner perspective card', () => {
      expect(wrapper.findComponent(StudentPerspectiveCardStub).exists()).toBe(true)
    })

    BddTest().then('it should pass the learner perspective to the learner perspective card', () => {
      const studentPerspectiveCard = wrapper.findComponent(StudentPerspectiveCardStub)

      expect(studentPerspectiveCard.props('perspective')).toBeDefined()
    })

    BddTest().then('it should render the associated element summary card', () => {
      expect(wrapper.findComponent(AssociatedElementSummaryCardStub).exists()).toBe(true)
    })

    BddTest().then('it should display the AssociatedElementSummaryCard with the correct props', () => {
      const associatedElementSummaryCard = wrapper.findComponent(AssociatedElementSummaryCardStub)

      expect(associatedElementSummaryCard.props('activityTitle')).toBe(mockedFeedbackDetailsWithAssociations.activity.title)
      expect(associatedElementSummaryCard.props('associations')).toEqual(mockedFeedbackDetailsWithAssociations.associations)
      expect(associatedElementSummaryCard.props('subActivities')).toEqual(mockedFeedbackDetailsWithAssociations.activity.subActivities)
    })

    BddTest().then('it should render the write feedback floating panel', () => {
      expect(wrapper.findComponent(FeedbackManagementFloatingPanelStub).exists()).toBe(true)
    })
  })

  BddTest().when('the component is mounted with a feedback id corresponding to submitted feedback', () => {
    beforeEach(async () => {
      route.path = ROUTES.STAFF.STUDENT_TRACKING.ACTIVITY_FEEDBACK.path.replace(':feedbackId', 'feedback-submitted')
      route.params = { feedbackId: 'feedback-submitted' }

      wrapper = mountComponent(ActivityFeedbackDetailsView, {
        props: { feedbackId: 'feedback-submitted' },
        global: { stubs },
      })

      await flushPromises()
    })

    BddTest().then('it should render the write feedback floating panel', () => {
      expect(wrapper.findComponent(FeedbackManagementFloatingPanelStub).exists()).toBe(true)
    })
  })

  BddTest().when('the component is mounted with a feedback id corresponding to feedback with sub-activity associations', () => {
    beforeEach(async () => {
      route.path = ROUTES.STAFF.STUDENT_TRACKING.ACTIVITY_FEEDBACK.path.replace(':feedbackId', mockedFeedbackDetailsWithSubAssociations.id)
      route.params = { feedbackId: mockedFeedbackDetailsWithSubAssociations.id }

      wrapper = mountComponent(ActivityFeedbackDetailsView, {
        props: { feedbackId: mockedFeedbackDetailsWithSubAssociations.id },
        global: { stubs },
      })

      await flushPromises()
    })

    BddTest().then('it should display the AssociatedElementSummaryCard with the sub-activities and their associations', () => {
      const associatedElementSummaryCard = wrapper.findComponent(AssociatedElementSummaryCardStub)

      expect(associatedElementSummaryCard.props('activityTitle')).toBe(mockedFeedbackDetailsWithSubAssociations.activity.title)
      expect(associatedElementSummaryCard.props('associations')).toEqual(mockedFeedbackDetailsWithSubAssociations.associations)
      expect(associatedElementSummaryCard.props('subActivities')).toEqual(mockedFeedbackDetailsWithSubAssociations.activity.subActivities)
    })
  })

  BddTest().when('the component is mounted without a feedback id', () => {
    beforeEach(async () => {
      route.path = ROUTES.STAFF.STUDENT_TRACKING.ACTIVITY_FEEDBACK.path.replace(':feedbackId', '')
      route.params = { feedbackId: '' }

      wrapper = mountComponent(ActivityFeedbackDetailsView, {
        global: { stubs },
      })

      await flushPromises()
    })

    BddTest().then('it should render the page title', () => {
      expect(wrapper.findComponent(PageTitleStub).exists()).toBe(true)
    })

    BddTest().then('it should render query suspense wrappers', () => {
      expect(wrapper.findAllComponents(QuerySuspenseStub)).toHaveLength(4)
    })

    BddTest().then('it should render the learner select with empty feedbacks', () => {
      const studentSelect = wrapper.findComponent(ActivityFeedbackStudentSelectStub)

      expect(studentSelect.exists()).toBe(true)
      expect(studentSelect.props('feedbacks')).toEqual([])
    })

    BddTest().then('it should not render the learner perspective card', () => {
      expect(wrapper.findComponent(StudentPerspectiveCardStub).exists()).toBe(false)
    })

    BddTest().then('it should not render the associated element summary card', () => {
      expect(wrapper.findComponent(AssociatedElementSummaryCardStub).exists()).toBe(false)
    })

    BddTest().then('it should not render the write feedback floating panel', () => {
      expect(wrapper.findComponent(FeedbackManagementFloatingPanelStub).exists()).toBe(false)
    })

    BddTest().then('it should not render the activity details drawer', () => {
      expect(wrapper.findComponent(ActivityDetailsDrawerStub).exists()).toBe(false)
    })
  })
})
