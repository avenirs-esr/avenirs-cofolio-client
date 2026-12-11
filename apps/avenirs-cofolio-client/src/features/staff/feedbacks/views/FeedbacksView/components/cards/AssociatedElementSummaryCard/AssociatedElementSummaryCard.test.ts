import type { DeclaredActivityAssociationsDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import type { AssociatedElementSummaryCardProps } from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/AssociatedElementSummaryCard/AssociatedElementSummaryCard.vue'
import { AvAccordionsGroupStub, AvAccordionStub, AvIconTextStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { CardStub, ICONS } from '@avenirs-esr/shared'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { mockedSubActivitiesOverviewDTO } from '@/__mocks__/fixtures/shared/activities.fixtures'
import { mockedFeedbackDetailsWithAssociations, mockedFeedbackDetailsWithoutAssociations } from '@/__mocks__/fixtures/staffs/feedbacks.fixtures'
import { mockedTraceDetailedWithFile } from '@/__mocks__/fixtures/student/traces.fixtures'
import { AssociatedElementCardStub } from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/AssociatedElementCard/AssociatedElementCard.stub'
import AssociatedElementSummaryCard from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/AssociatedElementSummaryCard/AssociatedElementSummaryCard.vue'
import { AssociatedElementDetailsDrawerStub } from '@/features/staff/feedbacks/views/FeedbacksView/components/drawers/AssociatedElementDetailsDrawer/AssociatedElementDetailsDrawer.stub'

const ACTIVITY_TITLE = 'Mon activité'
const EMPTY_MESSAGE = 'Aucun élément associé'

const CONTEXT_ORDER = [
  EAssociationContextType.TRACE,
  EAssociationContextType.DECLARED_SKILL,
  EAssociationContextType.DECLARED_EXPERIENCE,
]

const [firstSubActivity, secondSubActivity] = mockedSubActivitiesOverviewDTO
const subActivities = [firstSubActivity, secondSubActivity]

const subActivityTrace = { ...mockedTraceDetailedWithFile, id: 'sub-activity-trace' }

const associationsWithSubAssociations: DeclaredActivityAssociationsDTO = {
  ...mockedFeedbackDetailsWithAssociations.associations,
  subAssociations: [
    {
      subActivityId: firstSubActivity.id,
      traces: [subActivityTrace],
      skillProgresses: [],
      declaredExperiences: [],
    },
  ],
}

const activityAssociationsCount = mockedFeedbackDetailsWithAssociations.associations.traces.length
  + mockedFeedbackDetailsWithAssociations.associations.skillProgresses.length
  + mockedFeedbackDetailsWithAssociations.associations.declaredExperiences.length

BddTest().given('a AssociatedElementSummaryCard component', () => {
  let wrapper: VueWrapper<InstanceType<typeof AssociatedElementSummaryCard>>

  const stubs = {
    AvAccordion: AvAccordionStub,
    AvAccordionsGroup: AvAccordionsGroupStub,
    AvIconText: AvIconTextStub,
    Card: CardStub,
    AssociatedElementCard: AssociatedElementCardStub,
    AssociatedElementDetailsDrawer: AssociatedElementDetailsDrawerStub,
  }

  const mountWith = async (props: Partial<AssociatedElementSummaryCardProps> = {}) => {
    wrapper = mountComponent(AssociatedElementSummaryCard, {
      props: {
        activityTitle: ACTIVITY_TITLE,
        associations: associationsWithSubAssociations,
        subActivities,
        ...props,
      },
      global: { stubs },
    })
    await flushPromises()
  }

  const getCard = () => wrapper.findComponent(CardStub)
  const getTitle = () => wrapper.findComponent(AvIconTextStub)
  const getAccordionsGroup = () => wrapper.findComponent(AvAccordionsGroupStub)
  const getAccordions = () => wrapper.findAllComponents(AvAccordionStub)
  const getAccordion = (key: string) => wrapper.find(`[data-testid="feedback-associated-elements-accordion-${key}"]`)
  const getAccordionCards = (index: number) => getAccordions()[index].findAllComponents(AssociatedElementCardStub)
  const getAssociatedElementCards = () => wrapper.findAllComponents(AssociatedElementCardStub)
  const getAssociatedElementDetailsDrawer = () => wrapper.findComponent(AssociatedElementDetailsDrawerStub)

  BddTest().when('feedback has activity and sub-activity associations', () => {
    beforeEach(async () => {
      await mountWith()
    })

    BddTest().then('it should render the card', () => {
      expect(getCard().exists()).toBe(true)
    })

    BddTest().then('it should render the title with the total number of associations', () => {
      expect(getTitle().props('text')).toBe(`Récapitulatif des éléments associés (${activityAssociationsCount + 1})`)
    })

    BddTest().then('it should open the first accordion by default', () => {
      expect(getAccordionsGroup().props('activeAccordion')).toBe(0)
    })

    BddTest().then('it should render one accordion for the activity and one per sub-activity', () => {
      const accordions = getAccordions()

      expect(accordions).toHaveLength(subActivities.length + 1)
      expect(accordions[0].props('title')).toBe(`Activité "${ACTIVITY_TITLE}" (${activityAssociationsCount})`)
      expect(accordions[0].props('icon')).toBe(ICONS.ACTIVITY)
      expect(accordions[1].props('title')).toBe(`Sous-activité 1 - ${firstSubActivity.title} (1)`)
      expect(accordions[1].props('icon')).toBe(ICONS.SUB_ACTIVITY)
      expect(accordions[2].props('title')).toBe(`Sous-activité 2 - ${secondSubActivity.title} (0)`)
    })

    BddTest().then('it should render the activity associated elements in the correct order', () => {
      const activityCards = getAccordionCards(0)
      const renderedOrder = activityCards.map(card => CONTEXT_ORDER.indexOf(card.props('feedbackAssociatedElement').type))

      expect(activityCards).toHaveLength(activityAssociationsCount)
      expect(renderedOrder).toEqual([...renderedOrder].sort((a, b) => a - b))
    })

    BddTest().then('it should render the sub-activity associated elements in their accordion', () => {
      const subActivityCards = getAccordionCards(1)

      expect(subActivityCards).toHaveLength(1)
      expect(subActivityCards[0].props('feedbackAssociatedElement')).toEqual({
        type: EAssociationContextType.TRACE,
        data: subActivityTrace,
      })
    })

    BddTest().then('it should render the empty message in the sub-activity accordion without associations', () => {
      const emptyMessage = getAccordion(secondSubActivity.id).find('[data-testid="feedback-associated-elements-empty"]')

      expect(emptyMessage.exists()).toBe(true)
      expect(emptyMessage.text()).toBe(EMPTY_MESSAGE)
    })

    BddTest().then('it should open then close the drawer for each associated element', async () => {
      for (const card of getAssociatedElementCards()) {
        const element = card.props('feedbackAssociatedElement')

        card.vm.$emit('show-details', element)
        await vi.waitFor(() => expect(getAssociatedElementDetailsDrawer().exists()).toBe(true))

        const drawer = getAssociatedElementDetailsDrawer()

        expect(drawer.props('feedbackAssociatedElement')).toEqual(element)

        drawer.vm.$emit('close')
        await vi.waitFor(() => expect(drawer.exists()).toBe(false))
      }
    })
  })

  BddTest().when('feedback has no associations and no sub-activities', () => {
    beforeEach(async () => {
      await mountWith({
        associations: mockedFeedbackDetailsWithoutAssociations.associations,
        subActivities: [],
      })
    })

    BddTest().then('it should render the title with no associations', () => {
      expect(getTitle().props('text')).toBe('Récapitulatif des éléments associés (0)')
    })

    BddTest().then('it should only render the activity accordion', () => {
      expect(getAccordions()).toHaveLength(1)
      expect(getAccordions()[0].props('title')).toBe(`Activité "${ACTIVITY_TITLE}" (0)`)
    })

    BddTest().then('it should render the empty message and no AssociatedElementCard', () => {
      expect(getAssociatedElementCards()).toHaveLength(0)
      expect(wrapper.find('[data-testid="feedback-associated-elements-empty"]').text()).toBe(EMPTY_MESSAGE)
    })
  })
})
