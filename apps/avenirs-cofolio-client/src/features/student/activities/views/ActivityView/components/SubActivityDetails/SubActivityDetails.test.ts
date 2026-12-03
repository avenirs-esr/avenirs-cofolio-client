import type { VueWrapper } from '@vue/test-utils'
import type { SubActivityDetailsProps } from '@/features/student/activities/views/ActivityView/components/SubActivityDetails/SubActivityDetails.vue'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { ErrorCodes, ICONS, QuerySuspenseStub } from '@avenirs-esr/shared'
import { EAssociationContextType, EErrorCode } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { beforeEach, expect, vi } from 'vitest'
import { createMockedDeclaredActivityDetails, createMockedSubActivityContent } from '@/__mocks__/fixtures/student/activities.fixtures'
import { mockedDeclaredActivityAssociations, mockedEmptyAssociations } from '@/__mocks__/fixtures/student/associations.fixtures'
import {
  createGetAssociationsHandler,
  getAssociationsErrorHandler,
  getAssociationsLoadingHandler,
} from '@/__mocks__/msw/handlers/student/associations.handlers'
import { server } from '@/__mocks__/msw/server'
import { IconTitleCardContainerStub } from '@/common/components/cards/IconTitleCardContainer/IconTitleCardContainer.stub'
import { ActivityDetailsStub } from '@/features/student/activities/views/ActivityView/components/ActivityDetails/ActivityDetails.stub'
import { SubActivityDetailedDropdownStub } from '@/features/student/activities/views/ActivityView/components/overlays/SubActivityDetailedDropdown/SubActivityDetailedDropdown.stub'
import SubActivityDetails from '@/features/student/activities/views/ActivityView/components/SubActivityDetails/SubActivityDetails.vue'
import { countElementAssociations } from '@/features/student/associations'
import { ElementAssociationsCardsStub } from '@/features/student/associations/components/cards/ElementAssociationsCards/ElementAssociationsCards.stub'

const LOADING_ERROR_TITLE = 'Une erreur est survenue lors du chargement de la sous-activité'
const ASSOCIATIONS_COUNT = countElementAssociations(EAssociationContextType.DECLARED_ACTIVITY, mockedDeclaredActivityAssociations)

const associationsTitle = (count: number) => `Mes éléments associés (${count})`

BddTest().given('a sub-activity details component', () => {
  let wrapper: VueWrapper<InstanceType<typeof SubActivityDetails>>

  const declaredActivityId = 'declared-activity-4'
  const declaredActivityDetails = createMockedDeclaredActivityDetails(declaredActivityId)
  const subActivity = declaredActivityDetails.subActivities[0]!
  const INTERNAL_ERROR_ID = 'INTERNAL_ERROR_ID'

  const stubs = {
    QuerySuspense: QuerySuspenseStub,
    ActivityDetails: ActivityDetailsStub,
    SubActivityDetailedDropdown: SubActivityDetailedDropdownStub,
    IconTitleCardContainer: IconTitleCardContainerStub,
    ElementAssociationsCards: ElementAssociationsCardsStub,
  }

  function mountSubActivityDetails (props: SubActivityDetailsProps) {
    wrapper = mountComponent(SubActivityDetails, {
      props,
      global: { stubs },
    })
  }

  const getDropdown = () => wrapper.findComponent(SubActivityDetailedDropdownStub)
  const getQuerySuspense = () => wrapper.findComponent(QuerySuspenseStub)
  const getAssociationsCard = () => wrapper.find('[data-testid="sub-activity-details-associations"]').findComponent(IconTitleCardContainerStub)
  const getElementAssociationsCards = () => wrapper.findComponent(ElementAssociationsCardsStub)
  const subDeclaredActivityId = `sub-declared-activity-${subActivity.id}`

  async function mountLoadedSubActivityDetails () {
    mountSubActivityDetails({ declaredActivityDetails, subActivity })
    await vi.waitFor(() => expect(wrapper.findComponent(ActivityDetailsStub).exists()).toBe(true))
  }

  BddTest().when('the sub-activity content is loading', () => {
    beforeEach(() => {
      mountSubActivityDetails({
        declaredActivityDetails,
        subActivity: {
          id: 'loading-sub-activity',
          title: 'Sous-activité en chargement',
          publishable: true,
        },
      })
    })

    BddTest().then('it should show the dropdown loading, without declared activity to manage yet', () => {
      expect(getDropdown().props()).toMatchObject({
        subDeclaredActivityId: '',
        status: declaredActivityDetails.status,
        isLoading: true,
        disabled: false,
      })
    })

    BddTest().then('it should not render the associations card yet', () => {
      expect(wrapper.find('[data-testid="sub-activity-details-associations"]').exists()).toBe(false)
      expect(getElementAssociationsCards().exists()).toBe(false)
    })
  })

  BddTest().when('the sub-activity content is loaded', () => {
    beforeEach(async () => {
      mountSubActivityDetails({ declaredActivityDetails, subActivity })

      await vi.waitFor(() => expect(wrapper.findComponent(ActivityDetailsStub).exists()).toBe(true))
    })

    BddTest().then('it should render the main container', () => {
      expect(wrapper.find('[data-testid="sub-activity-details"]').exists()).toBe(true)
    })

    BddTest().then('it should render the activity details with the sub-activity content in place of the main activity', () => {
      expect(wrapper.findComponent(ActivityDetailsStub).props('declaredActivityDetails')).toEqual({
        ...declaredActivityDetails,
        activity: createMockedSubActivityContent(declaredActivityId, subActivity.id),
      })
    })

    BddTest().then('it should let the declared activity of the sub-activity be managed under the status of the main one', () => {
      expect(getDropdown().props()).toMatchObject({
        subDeclaredActivityId: `sub-declared-activity-${subActivity.id}`,
        status: declaredActivityDetails.status,
        isLoading: false,
        disabled: false,
        disabledTooltip: undefined,
      })
    })
  })

  BddTest().when('the sub-activity content and its associations are loaded', () => {
    beforeEach(async () => {
      await mountLoadedSubActivityDetails()
      await vi.waitFor(() => expect(getElementAssociationsCards().props('associations')).toBeDefined())
    })

    BddTest().then('it should render the associations card with the associations count and icon', () => {
      expect(getAssociationsCard().props('title')).toBe(associationsTitle(ASSOCIATIONS_COUNT))
      expect(getAssociationsCard().props('titleIcon')).toBe(ICONS.ASSOCIATIONS)
    })

    BddTest().then('it should display the associations of the declared sub-activity', () => {
      expect(getElementAssociationsCards().props()).toMatchObject({
        contextType: EAssociationContextType.DECLARED_ACTIVITY,
        elementId: subDeclaredActivityId,
        associations: mockedDeclaredActivityAssociations,
        error: null,
        isLoading: false,
        isChild: true,
      })
    })
  })

  BddTest().when('the declared sub-activity has no associations', () => {
    beforeEach(async () => {
      server.use(createGetAssociationsHandler(mockedEmptyAssociations))
      await mountLoadedSubActivityDetails()
      await vi.waitFor(() => expect(getElementAssociationsCards().props('associations')).toEqual(mockedEmptyAssociations))
    })

    BddTest().then('it should display a zero associations count in the card title', () => {
      expect(getAssociationsCard().props('title')).toBe(associationsTitle(0))
    })

    BddTest().then('it should not be loading the associations anymore', () => {
      expect(getElementAssociationsCards().props('isLoading')).toBe(false)
    })
  })

  BddTest().when('the associations of the declared sub-activity are loading', () => {
    beforeEach(async () => {
      server.use(getAssociationsLoadingHandler)
      await mountLoadedSubActivityDetails()
    })

    BddTest().then('it should show the associations as loading', () => {
      expect(getElementAssociationsCards().props()).toMatchObject({
        elementId: subDeclaredActivityId,
        associations: undefined,
        isLoading: true,
      })
    })

    BddTest().then('it should display a zero associations count in the card title', () => {
      expect(getAssociationsCard().props('title')).toBe(associationsTitle(0))
    })
  })

  BddTest().when('the associations of the declared sub-activity fail to load', () => {
    beforeEach(async () => {
      server.use(getAssociationsErrorHandler)
      await mountLoadedSubActivityDetails()
      await vi.waitFor(() => expect(getElementAssociationsCards().props('error')).toBeTruthy())
    })

    BddTest().then('it should pass the fetch error to the element associations', () => {
      expect(getElementAssociationsCards().props('error')).toMatchObject({ code: ErrorCodes.SERVER })
    })

    BddTest().then('it should display a zero associations count in the card title', () => {
      expect(getAssociationsCard().props('title')).toBe(associationsTitle(0))
    })

    BddTest().then('it should still render the activity details', () => {
      expect(wrapper.findComponent(ActivityDetailsStub).exists()).toBe(true)
    })
  })

  BddTest().when('the sub-activity does not belong to the declared activity', () => {
    beforeEach(async () => {
      mountSubActivityDetails({
        declaredActivityDetails,
        subActivity: {
          id: 'unknown-sub-activity',
          title: 'Sous-activité inconnue',
          publishable: true,
        },
      })

      await vi.waitFor(() => expect(getQuerySuspense().props('error')).toBeTruthy())
    })

    BddTest().then('it should not render the activity details', () => {
      expect(wrapper.findComponent(ActivityDetailsStub).exists()).toBe(false)
    })

    BddTest().then('it should display the not found error as a loading error', () => {
      expect(getQuerySuspense().props('error')).toMatchObject({ code: EErrorCode.ACTIVITY_NOT_FOUND })
      expect(getQuerySuspense().props('errorTitle')).toBe(LOADING_ERROR_TITLE)
    })

    BddTest().then('it should not render the associations card', () => {
      expect(wrapper.find('[data-testid="sub-activity-details-associations"]').exists()).toBe(false)
      expect(getElementAssociationsCards().exists()).toBe(false)
    })

    BddTest().then('it should disable the dropdown with the loading error as tooltip', () => {
      expect(getDropdown().props()).toMatchObject({
        isLoading: false,
        disabled: true,
        disabledTooltip: LOADING_ERROR_TITLE,
      })
    })
  })

  BddTest().when('the API returns an error', () => {
    beforeEach(async () => {
      mountSubActivityDetails({
        declaredActivityDetails,
        subActivity: {
          id: INTERNAL_ERROR_ID,
          title: 'Sous-activité en erreur',
          publishable: true,
        },
      })

      await vi.waitFor(() => expect(getQuerySuspense().props('error')).toBeTruthy())
    })

    BddTest().then('it should not render the activity details', () => {
      expect(wrapper.findComponent(ActivityDetailsStub).exists()).toBe(false)
    })

    BddTest().then('it should display the server error as a loading error', () => {
      expect(getQuerySuspense().props('error')).toMatchObject({ code: ErrorCodes.SERVER })
      expect(getQuerySuspense().props('errorTitle')).toBe(LOADING_ERROR_TITLE)
    })

    BddTest().then('it should not render the associations card', () => {
      expect(wrapper.find('[data-testid="sub-activity-details-associations"]').exists()).toBe(false)
      expect(getElementAssociationsCards().exists()).toBe(false)
    })

    BddTest().then('it should disable the dropdown with the loading error as tooltip', () => {
      expect(getDropdown().props()).toMatchObject({
        isLoading: false,
        disabled: true,
        disabledTooltip: LOADING_ERROR_TITLE,
      })
    })
  })
})
