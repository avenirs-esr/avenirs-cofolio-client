import type { VueWrapper } from '@vue/test-utils'
import type { SubActivityDetailsProps } from '@/features/student/activities/views/ActivityView/components/SubActivityDetails/SubActivityDetails.vue'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { ErrorCodes, QuerySuspenseStub } from '@avenirs-esr/shared'
import { EErrorCode } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { beforeEach, expect, vi } from 'vitest'
import { createMockedDeclaredActivityDetails, createMockedSubActivityContent } from '@/__mocks__/fixtures/student/activities.fixtures'
import { ActivityDetailsStub } from '@/features/student/activities/views/ActivityView/components/ActivityDetails/ActivityDetails.stub'
import { SubActivityDetailedDropdownStub } from '@/features/student/activities/views/ActivityView/components/overlays/SubActivityDetailedDropdown/SubActivityDetailedDropdown.stub'
import SubActivityDetails from '@/features/student/activities/views/ActivityView/components/SubActivityDetails/SubActivityDetails.vue'

const LOADING_ERROR_TITLE = 'Une erreur est survenue lors du chargement de la sous-activité'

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
  }

  function mountSubActivityDetails (props: SubActivityDetailsProps) {
    wrapper = mountComponent(SubActivityDetails, {
      props,
      global: { stubs },
    })
  }

  const getDropdown = () => wrapper.findComponent(SubActivityDetailedDropdownStub)
  const getQuerySuspense = () => wrapper.findComponent(QuerySuspenseStub)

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

    BddTest().then('it should disable the dropdown with the loading error as tooltip', () => {
      expect(getDropdown().props()).toMatchObject({
        isLoading: false,
        disabled: true,
        disabledTooltip: LOADING_ERROR_TITLE,
      })
    })
  })
})
