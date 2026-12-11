import type { VueWrapper } from '@vue/test-utils'
import type { AssociatedElementSummaryCardProps } from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/AssociatedElementSummaryCard/AssociatedElementSummaryCard.vue'
import { AvAccordionsGroupStub, AvAccordionStub, AvIconTextStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { CardStub, ICONS, QuerySuspenseStub } from '@avenirs-esr/shared'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { interpolateTranslation, mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { mockedFeedbackDetailsWithoutAssociations, mockedFeedbackDetailsWithSubAssociations } from '@/__mocks__/fixtures/staffs/feedbacks.fixtures'
import { AssociatedElementCardStub } from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/AssociatedElementCard/AssociatedElementCard.stub'
import AssociatedElementSummaryCard from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/AssociatedElementSummaryCard/AssociatedElementSummaryCard.vue'
import { AssociatedElementDetailsDrawerStub } from '@/features/staff/feedbacks/views/FeedbacksView/components/drawers/AssociatedElementDetailsDrawer/AssociatedElementDetailsDrawer.stub'

const EMPTY_MESSAGE = 'Aucun élément associé'
const SUMMARY_TITLE = 'Récapitulatif des éléments associés ({count})'
const ACTIVITY_ACCORDION_TITLE = 'Activité "{title}" ({count})'
const SUB_ACTIVITY_ACCORDION_TITLE = 'Sous-activité "{title}" ({count})'

const contextOrder = [
  EAssociationContextType.TRACE,
  EAssociationContextType.DECLARED_SKILL,
  EAssociationContextType.DECLARED_EXPERIENCE,
]

const defaultProps: AssociatedElementSummaryCardProps = {
  activityTitle: mockedFeedbackDetailsWithSubAssociations.activity.title,
  associations: mockedFeedbackDetailsWithSubAssociations.associations,
  subActivities: mockedFeedbackDetailsWithSubAssociations.activity.subActivities,
}

const noAssociationsProps: AssociatedElementSummaryCardProps = {
  ...defaultProps,
  associations: mockedFeedbackDetailsWithoutAssociations.associations,
  subActivities: [],
}

const [firstSubActivity, secondSubActivity] = defaultProps.subActivities
const [firstSubAssociation] = defaultProps.associations.subAssociations

const activityAssociationsCount = defaultProps.associations.traces.length
  + defaultProps.associations.skillProgresses.length
  + defaultProps.associations.declaredExperiences.length

const firstSubAssociationCount = firstSubAssociation.traces.length
  + firstSubAssociation.skillProgresses.length
  + firstSubAssociation.declaredExperiences.length

BddTest().given('a AssociatedElementSummaryCard component', () => {
  let wrapper: VueWrapper<InstanceType<typeof AssociatedElementSummaryCard>>

  const stubs = {
    AvAccordion: AvAccordionStub,
    AvAccordionsGroup: AvAccordionsGroupStub,
    AvIconText: AvIconTextStub,
    Card: CardStub,
    QuerySuspense: QuerySuspenseStub,
    AssociatedElementCard: AssociatedElementCardStub,
    AssociatedElementDetailsDrawer: AssociatedElementDetailsDrawerStub,
  }

  const mountWith = async (props: Partial<AssociatedElementSummaryCardProps> = {}) => {
    wrapper = mountComponent(AssociatedElementSummaryCard, {
      props: {
        ...defaultProps,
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
  const getAccordion = (key: string) => getAccordions().find(accordion => accordion.attributes('data-key') === key)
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
      expect(getTitle().props('text')).toBe(interpolateTranslation(SUMMARY_TITLE, { count: (activityAssociationsCount + firstSubAssociationCount).toString() }))
    })

    BddTest().then('it should open the first accordion by default', () => {
      expect(getAccordionsGroup().props('activeAccordion')).toBe(0)
    })

    BddTest().then('it should render one accordion for the activity and one per sub-activity', () => {
      const accordions = getAccordions()

      expect(accordions).toHaveLength(defaultProps.subActivities.length + 1)
      expect(accordions[0].props('title')).toBe(interpolateTranslation(ACTIVITY_ACCORDION_TITLE, { title: defaultProps.activityTitle, count: activityAssociationsCount.toString() }))
      expect(accordions[0].props('icon')).toBe(ICONS.ACTIVITY)
      expect(accordions[1].props('title')).toBe(interpolateTranslation(SUB_ACTIVITY_ACCORDION_TITLE, { title: firstSubActivity.title, count: firstSubAssociationCount.toString() }))
      expect(accordions[2].props('title')).toBe(interpolateTranslation(SUB_ACTIVITY_ACCORDION_TITLE, { title: secondSubActivity.title, count: '0' }))
    })

    BddTest().then('it should render the activity associated elements in the correct order', () => {
      const activityCards = getAccordionCards(0)
      const renderedOrder = activityCards.map(card => contextOrder.indexOf(card.props('feedbackAssociatedElement').type))

      expect(activityCards).toHaveLength(activityAssociationsCount)
      expect(renderedOrder).toEqual([...renderedOrder].sort((a, b) => a - b))
    })

    BddTest().then('it should render the sub-activity associated elements in their accordion', () => {
      const subActivityCards = getAccordionCards(1)

      expect(subActivityCards).toHaveLength(firstSubAssociationCount)
      expect(subActivityCards[0].props('feedbackAssociatedElement')).toEqual({
        type: EAssociationContextType.TRACE,
        data: firstSubAssociation.traces[0],
      })
    })

    BddTest().then('it should render the empty message in the sub-activity accordion without associations', () => {
      const querySuspense = getAccordion(secondSubActivity.id)?.findComponent(QuerySuspenseStub)

      expect(querySuspense?.props('isEmpty')).toBe(true)
      expect(querySuspense?.props('emptyStateMessage')).toBe(EMPTY_MESSAGE)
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
      await mountWith(noAssociationsProps)
    })

    BddTest().then('it should render the title with no associations', () => {
      expect(getTitle().props('text')).toBe(interpolateTranslation(SUMMARY_TITLE, { count: '0' }))
    })

    BddTest().then('it should only render the activity accordion', () => {
      expect(getAccordions()).toHaveLength(1)
      expect(getAccordions()[0].props('title')).toBe(interpolateTranslation(ACTIVITY_ACCORDION_TITLE, { title: noAssociationsProps.activityTitle, count: '0' }))
    })

    BddTest().then('it should render the empty message and no AssociatedElementCard', () => {
      expect(getAssociatedElementCards()).toHaveLength(0)
      const querySuspense = wrapper.findComponent(QuerySuspenseStub)

      expect(querySuspense.props('isEmpty')).toBe(true)
      expect(querySuspense.props('emptyStateMessage')).toBe(EMPTY_MESSAGE)
    })
  })
})
