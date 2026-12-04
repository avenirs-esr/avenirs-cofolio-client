import type { DeclaredActivityViewDTO, SubDeclaredActivityViewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import type { AssociatedActivityCardProps } from '@/features/student/associations/components/cards/AssociatedActivityCard/AssociatedActivityCard.vue'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EActivityThematic, EAssociationContextType, EDeclaredActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { mount } from '@vue/test-utils'
import { expect, vi } from 'vitest'
import {
  ActivityThematicBadgeStub
} from '@/common/activities/badges/ActivityThematicBadge/ActivityThematicBadge.stub'
import { DeclaredActivityStatusBadgeStub } from '@/common/activities/badges/DeclaredActivityStatusBadge/DeclaredActivityStatusBadge.stub'
import { ROUTES } from '@/common/constants'
import AssociatedActivityCard from '@/features/student/associations/components/cards/AssociatedActivityCard/AssociatedActivityCard.vue'
import { AssociationCardStub } from '@/features/student/associations/components/cards/AssociationCard/AssociationCard.stub'

BddTest().given('an associated activity card', () => {
  let wrapper: VueWrapper<InstanceType<typeof AssociatedActivityCard>>

  const stubs = {
    AssociationCard: AssociationCardStub,
    ActivityThematicBadge: ActivityThematicBadgeStub,
    DeclaredActivityStatusBadge: DeclaredActivityStatusBadgeStub
  }

  const mockedDeclaredActivity: DeclaredActivityViewDTO = {
    id: '1',
    activityId: 'id-1',
    title: 'Activity title',
    summary: 'Activity summary',
    thematic: EActivityThematic.RESUMES,
    status: EDeclaredActivityStatus.IN_PROGRESS
  } as DeclaredActivityViewDTO

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted', () => {
    const props: AssociatedActivityCardProps = {
      declaredActivity: mockedDeclaredActivity
    }

    beforeEach(() => {
      wrapper = mount(AssociatedActivityCard, { props, global: { stubs } })
    })

    BddTest().then('it should render the AssociationCard with the correct props', () => {
      const associationCard = wrapper.findComponent(AssociationCardStub)

      expect(associationCard.exists()).toBe(true)
      expect(associationCard.props()).toMatchObject({
        title: mockedDeclaredActivity.title,
        contextType: EAssociationContextType.DECLARED_ACTIVITY,
        to: {
          name: ROUTES.STUDENT.ACTIVITY.name,
          params: {
            id: mockedDeclaredActivity.id,
            thematic: mockedDeclaredActivity.thematic
          }
        }
      })
    })

    BddTest().then('it should pass disabled as false to the AssociationCard by default', () => {
      const associationCard = wrapper.findComponent(AssociationCardStub)
      expect(associationCard.props('disabled')).toBe(false)
    })

    BddTest().then('it should render the status badge with the correct status', () => {
      const statusBadge = wrapper.findComponent(DeclaredActivityStatusBadgeStub)

      expect(statusBadge.exists()).toBe(true)
      expect(statusBadge.props('status')).toBe(EDeclaredActivityStatus.IN_PROGRESS)
    })
  })

  BddTest().when('the component is mounted with disabled=true', () => {
    const props: AssociatedActivityCardProps = {
      declaredActivity: mockedDeclaredActivity,
      disabled: true,
      disabledTooltip: 'Indisponible'
    }

    beforeEach(() => {
      wrapper = mount(AssociatedActivityCard, { props, global: { stubs } })
    })

    BddTest().then('it should pass the disabled state and tooltip to the AssociationCard', () => {
      const associationCard = wrapper.findComponent(AssociationCardStub)
      expect(associationCard.props('disabled')).toBe(true)
      expect(associationCard.props('disabledTooltip')).toBe('Indisponible')
    })
  })

  BddTest().when('the component is mounted with a sub-activity', () => {
    const subDeclaredActivity: SubDeclaredActivityViewDTO = {
      id: 'sub-declared-activity-1',
      activityId: 'sub-activity-1',
      title: 'Sub-activity title',
      status: EDeclaredActivityStatus.IN_PROGRESS
    }

    beforeEach(() => {
      wrapper = mountComponent(AssociatedActivityCard, {
        props: {
          declaredActivity: {
            ...subDeclaredActivity,
            mainDeclaredActivity: mockedDeclaredActivity,
          },
        },
        global: { stubs },
      })
    })

    BddTest().then('it should render the AssociationCard of the sub-activity, linked to its section in its main activity', () => {
      expect(wrapper.findComponent(AssociationCardStub).props()).toMatchObject({
        title: subDeclaredActivity.title,
        contextType: EAssociationContextType.DECLARED_ACTIVITY,
        to: {
          name: ROUTES.STUDENT.ACTIVITY.name,
          params: { id: mockedDeclaredActivity.id, thematic: mockedDeclaredActivity.thematic },
          query: { section: subDeclaredActivity.activityId }
        },
        isChild: true,
      })
    })

    BddTest().then('it should display the title of its main activity instead of the badges and the summary', () => {
      expect(wrapper.find('[data-testid="activity-association-card-main-activity"]').text()).toBe(`Activité principale\u00A0: ${mockedDeclaredActivity.title}`)
      expect(wrapper.findComponent(ActivityThematicBadgeStub).exists()).toBe(false)
      expect(wrapper.findComponent(DeclaredActivityStatusBadgeStub).exists()).toBe(false)
      expect(wrapper.find('[data-testid="activity-association-card-summary"]').exists()).toBe(false)
    })
  })
})
