import type { AvInteractiveProps } from '@avenirs-esr/avenirs-dsav'
import type { VueWrapper } from '@vue/test-utils'
import type { MaybeRefOrGetter } from 'vue'
import type { SubActivityDetailedDropdownProps } from '@/features/student/activities/views/ActivityView/components/overlays/SubActivityDetailedDropdown/SubActivityDetailedDropdown.vue'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EAssociationContextType, EDeclaredActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { toValue } from 'vue'
import SubActivityDetailedDropdown from '@/features/student/activities/views/ActivityView/components/overlays/SubActivityDetailedDropdown/SubActivityDetailedDropdown.vue'
import { ManageAssociableEntityDropdownStub } from '@/features/student/associations/components/overlays/dropdowns/ManageAssociableEntityDropdown/ManageAssociableEntityDropdown.stub'

const ENTITY_NAME = 'ma sous-activité'

const defaultProps: SubActivityDetailedDropdownProps = {
  subDeclaredActivityId: 'sub-declared-activity-id',
  status: EDeclaredActivityStatus.IN_PROGRESS,
}

const receivedStatus = ref<EDeclaredActivityStatus>()
const mockedAssociationLock = ref<AvInteractiveProps>({})

vi.mock('@/common/activities/composables/use-declared-activity-association-lock/use-declared-activity-association-lock', () => ({
  useDeclaredActivityAssociationLock: (status: MaybeRefOrGetter<EDeclaredActivityStatus>) => {
    receivedStatus.value = toValue(status)
    return mockedAssociationLock
  }
}))

BddTest().given('a sub-activity detailed dropdown', () => {
  let wrapper: VueWrapper<InstanceType<typeof SubActivityDetailedDropdown>>

  const stubs = {
    ManageAssociableEntityDropdown: ManageAssociableEntityDropdownStub,
  }

  const mountWith = (props: Partial<SubActivityDetailedDropdownProps> = {}) => {
    wrapper = mount(SubActivityDetailedDropdown, {
      props: {
        ...defaultProps,
        ...props,
      },
      global: { stubs },
    })
  }

  const getDropdown = () => wrapper.findComponent(ManageAssociableEntityDropdownStub)

  BddTest().when('the component is mounted', () => {
    const associationLock: AvInteractiveProps = {
      disabled: true,
      disabledTooltip: 'Associations verrouillées',
    }

    beforeEach(() => {
      mockedAssociationLock.value = associationLock
      mountWith()
    })

    BddTest().then('it should manage the associations of the declared activity of the sub-activity', () => {
      expect(getDropdown().props()).toMatchObject({
        elementId: defaultProps.subDeclaredActivityId,
        contextType: EAssociationContextType.DECLARED_ACTIVITY,
        entityName: ENTITY_NAME,
      })
    })

    BddTest().then('it should only offer the association and dissociation actions', () => {
      expect(getDropdown().props('actions')).toEqual([])
    })

    BddTest().then('it should read the association lock of the status of the declared activity', () => {
      expect(receivedStatus.value).toBe(defaultProps.status)
    })

    BddTest().then('it should apply this lock to the association and dissociation actions', () => {
      expect(getDropdown().props()).toMatchObject({
        associationInteractiveProps: associationLock,
        dissociationInteractiveProps: associationLock,
      })
    })
  })

  BddTest().when('interactive properties are given', () => {
    const avInteractiveProps: AvInteractiveProps = {
      disabled: true,
      disabledTooltip: 'Erreur de chargement',
      isLoading: true,
    }

    beforeEach(() => {
      mountWith(avInteractiveProps)
    })

    BddTest().then('it should forward them to the dropdown', () => {
      expect(getDropdown().vm.$attrs).toMatchObject(avInteractiveProps)
    })
  })
})
