import type { FeedbackStaffListItemDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { CardStub } from '@avenirs-esr/shared'
import { EActivityStatus, EActivityThematic, EFeedbackStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { beforeEach, expect, vi } from 'vitest'
import { mockedActivityContentEmptyTargets } from '@/__mocks__/fixtures/shared/activities.fixtures'
import { FeedbackIterationBadgeStub } from '@/features/staff/feedbacks/components/badges/FeedbackIterationBadge/FeedbackIterationBadge.stub'
import { FeedbackStatusBadgeStub } from '@/features/staff/feedbacks/components/badges/FeedbackStatusBadge/FeedbackStatusBadge.stub'
import FeedbackCard from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/FeedbackCard/FeedbackCard.vue'

const mockFormatLastModified = vi.fn((value: string) => `formatted-${value}`)
const mockFormatTranslatedDateTime = vi.fn((value: string) => `translated-${value}`)

vi.mock('@avenirs-esr/shared', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/shared')>()

  return {
    ...actual,
    useDateUtils: () => ({
      formatLastModified: mockFormatLastModified,
      formatTranslatedDateTime: mockFormatTranslatedDateTime,
    }),
  }
})

const feedback: FeedbackStaffListItemDTO = {
  id: 'feedback-1',
  student: {
    id: 'student-1',
    email: 'camille.le@test.fr',
    firstName: 'Camille',
    lastName: 'Le',
  },
  activity: {
    id: 'activity-1',
    activityStatus: EActivityStatus.PUBLISHED,
    title: 'Master Biologie Marine',
    thematic: EActivityThematic.SELF_KNOWLEDGE,
    summary: '',
    description: '',
    feedbackAllowedIterations: 3,
    national: false,
    enableReflection: false,
    traceAllowedAssociations: 0,
    rights: [],
    ...mockedActivityContentEmptyTargets,
    subActivities: [],
    createdAt: '2025-03-15T10:00:00.000Z',
    updatedAt: '2025-03-18T14:30:00.000Z',
  },
  status: EFeedbackStatus.NEW,
  iteration: 1,
  createdAt: '2025-03-15T10:00:00.000Z',
  updatedAt: '2025-03-18T14:30:00.000Z',
}

const stubs = {
  Card: CardStub,
  FeedbackStatusBadge: FeedbackStatusBadgeStub,
  FeedbackIterationBadge: FeedbackIterationBadgeStub,
}

BddTest().given('a FeedbackCard component', () => {
  let wrapper: ReturnType<typeof mountComponent<typeof FeedbackCard>>

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted', () => {
    beforeEach(() => {
      wrapper = mountComponent(FeedbackCard, {
        props: { feedback },
        global: { stubs },
      })
    })

    BddTest().then('it should render the card', () => {
      expect(wrapper.findComponent(CardStub).exists()).toBe(true)
    })

    BddTest().then('it should render the student name', () => {
      expect(wrapper.text()).toContain('Camille Le')
    })

    BddTest().then('it should render the activity title', () => {
      expect(wrapper.text()).toContain('Master Biologie Marine')
    })

    BddTest().then('it should render the status badge', () => {
      const badge = wrapper.findComponent(FeedbackStatusBadgeStub)

      expect(badge.exists()).toBe(true)
      expect(badge.props('feedbackStatus')).toBe(EFeedbackStatus.NEW)
    })

    BddTest().then('it should render the iteration badge', () => {
      const badge = wrapper.findComponent(FeedbackIterationBadgeStub)

      expect(badge.exists()).toBe(true)
      expect(badge.props('iteration')).toBe(1)
    })

    BddTest().then('it should format createdAt', () => {
      expect(mockFormatLastModified).toHaveBeenCalledWith(feedback.createdAt!)
    })

    BddTest().then('it should format updatedAt', () => {
      expect(mockFormatTranslatedDateTime).toHaveBeenCalledWith(feedback.updatedAt!)
    })
  })
})
