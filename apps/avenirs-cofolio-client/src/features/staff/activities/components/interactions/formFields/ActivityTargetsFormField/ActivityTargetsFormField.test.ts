import type { AvAutocompleteOption } from '@avenirs-esr/avenirs-dsav'
import type { ActivityDraftUpdateRequest } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import type { EditActivityFormData } from '@/features/staff/activities/types/forms.types'
import { AvMessageStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { EActivityThematic } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { useForm } from '@tanstack/vue-form'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import {
  mockedDevProgramOptionNode,
  mockedDevStudentGroupNode,
  mockedOutOfScopeTargetId,
  mockedPrimaryInstitutionNode,
  mockedProgramNode,
  mockedProgramStudentGroupNode,
  mockedSecondaryInstitutionNode,
} from '@/__mocks__/fixtures/staffs/staff-scope.fixtures'
import { getStaffScopeErrorHandler } from '@/__mocks__/msw/handlers/staffs/staff-scope.handlers'
import { server } from '@/__mocks__/msw/server'
import { AutocompleteStub } from '@/common/components/interaction/selects/Autocomplete/Autocomplete.stub'
import { DeleteOverlayStub } from '@/common/components/overlay/DeleteOverlay/DeleteOverlay.stub'
import ActivityTargetCompactCard from '@/features/staff/activities/components/cards/ActivityTargetCompactCard/ActivityTargetCompactCard.vue'
import ActivityTargetsFormField from '@/features/staff/activities/components/interactions/formFields/ActivityTargetsFormField/ActivityTargetsFormField.vue'
import { ACTIVITY_TRACE_SETTING_INFINITY_VALUE } from '@/features/staff/activities/config'
import { EditActivityFormDataBannerAction } from '@/features/staff/activities/types/forms.types'
import { ToggleParameterCardStub } from '@/features/staff/global/components/cards/ToggleParameterCard/ToggleParameterCard.stub'

interface MountFieldOptions {
  institutionIds?: string[]
  groupIds?: string[]
  isNational?: boolean
}

const onAutosave = vi.fn<(value: ActivityDraftUpdateRequest) => void>()

function mountField ({
  institutionIds = [],
  groupIds = [],
  isNational = false,
}: MountFieldOptions = {}) {
  const TestWrapper = defineComponent({
    setup () {
      const defaultValues: EditActivityFormData = {
        title: 'Test activity',
        thematic: EActivityThematic.TRANSVERSAL,
        description: '',
        enableReflection: true,
        recommendedCompletionContexts: '',
        startDate: undefined,
        endDate: undefined,
        feedbackAllowedIterations: undefined,
        summary: '',
        traceAllowedAssociations: ACTIVITY_TRACE_SETTING_INFINITY_VALUE,
        bannerAction: EditActivityFormDataBannerAction.NONE,
        files: [],
        links: [],
        isNational,
        assessmentComment: false,
        assessmentValidation: false,
        targetInstitutionIds: institutionIds,
        targetGroupIds: groupIds,
      }

      const form = useForm({ defaultValues })

      return { form, onAutosave }
    },
    components: { ActivityTargetsFormField },
    template: `
      <ActivityTargetsFormField
        :form="form"
        @autosave="onAutosave"
      />
    `,
  })

  return mountComponent(TestWrapper, {
    global: {
      stubs: {
        Autocomplete: AutocompleteStub,
        ToggleParameterCard: ToggleParameterCardStub,
        AvMessage: AvMessageStub,
        DeleteOverlay: DeleteOverlayStub
      },
    },
  })
}

BddTest().given('an ActivityTargetsFormField component', () => {
  let wrapper: ReturnType<typeof mountField>

  const getAutocomplete = () =>
    wrapper.findComponent(AutocompleteStub) as VueWrapper<InstanceType<typeof AutocompleteStub>>

  const getOptions = () =>
    getAutocomplete().props('options') as AvAutocompleteOption[]

  const getOption = (id: string) =>
    getOptions().find(option => option.value === id)!

  const getNationalToggle = () =>
    wrapper.findComponent(ToggleParameterCardStub) as VueWrapper<InstanceType<typeof ToggleParameterCardStub>>

  const getActivityTargetsScopeMessage = () =>
    wrapper.find('[data-testid="activity-targets-scope-message"]')

  const getSelectedItems = () =>
    wrapper.findAll('[data-testid="activity-targets-selected-item"]')

  const getDeleteButtons = () =>
    wrapper.findAll('[data-testid="delete-target"]')

  const select = async (...ids: string[]) => {
    getAutocomplete().vm.$emit('update:modelValue', ids.map(getOption))
    await flushPromises()
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the staff scope is loaded', () => {
    beforeEach(async () => {
      wrapper = mountField({ isNational: true })
      await flushPromises()
    })

    BddTest().then('it should offer the targets grouped by type with their hierarchical context', () => {
      expect(getOptions()).toEqual([
        {
          value: mockedPrimaryInstitutionNode.id,
          label: mockedPrimaryInstitutionNode.title,
          description: 'Établissement',
        },
        {
          value: mockedSecondaryInstitutionNode.id,
          label: mockedSecondaryInstitutionNode.title,
          description: `Établissement · ${mockedPrimaryInstitutionNode.title}`,
        },
        {
          value: mockedProgramNode.id,
          label: mockedProgramNode.title,
          description: 'Formation',
        },
        {
          value: mockedDevProgramOptionNode.id,
          label: mockedDevProgramOptionNode.title,
          description: `Option de formation · ${mockedProgramNode.title}`,
        },
        {
          value: mockedDevStudentGroupNode.id,
          label: mockedDevStudentGroupNode.title,
          description: `Groupe d'apprenants · ${mockedProgramNode.title} › ${mockedDevProgramOptionNode.title}`,
        },
        {
          value: mockedProgramStudentGroupNode.id,
          label: mockedProgramStudentGroupNode.title,
          description: `Groupe d'apprenants · ${mockedProgramNode.title}`,
        },
      ])
    })

    BddTest().then('it should flag the activity as national and disable the targets selection', () => {
      expect(getNationalToggle().props('modelValue')).toBe(true)
      expect(getAutocomplete().props('inputOptions')).toMatchObject({
        disabled: true,
      })
      expect(getActivityTargetsScopeMessage().text()).toContain('Activité nationale')
      expect(getSelectedItems()).toHaveLength(0)
    })
  })

  BddTest().when('the national toggle is switched on while targets are selected', () => {
    beforeEach(async () => {
      wrapper = mountField({
        institutionIds: [mockedSecondaryInstitutionNode.id],
        groupIds: [mockedProgramNode.id],
      })

      await flushPromises()

      getNationalToggle().vm.$emit('update:modelValue', true)
      await flushPromises()
    })

    BddTest().then('it should clear the targets and autosave the national scope', () => {
      expect(getSelectedItems()).toHaveLength(0)

      expect(onAutosave).toHaveBeenCalledWith({
        national: true,
        targetInstitutionIds: [],
        targetGroupIds: [],
      })
    })
  })

  BddTest().when('the national toggle is switched off', () => {
    beforeEach(async () => {
      wrapper = mountField({ isNational: true })

      await flushPromises()

      getNationalToggle().vm.$emit('update:modelValue', false)
      await flushPromises()
    })

    BddTest().then('it should enable the targets selection and autosave the non-national scope', () => {
      expect(getAutocomplete().props('inputOptions')).toMatchObject({
        disabled: false,
      })

      expect(onAutosave).toHaveBeenCalledWith({ national: false })
    })
  })

  BddTest().when('the activity already has targets', () => {
    beforeEach(async () => {
      wrapper = mountField({
        institutionIds: [mockedSecondaryInstitutionNode.id],
        groupIds: [
          mockedDevProgramOptionNode.id,
          mockedOutOfScopeTargetId,
        ],
      })

      await flushPromises()
    })

    BddTest().then('it should flag the activity as targeted', () => {
      expect(getActivityTargetsScopeMessage().text()).toContain('Activité ciblée')
    })

    BddTest().then('it should display the existing targets with their type', () => {
      expect(getSelectedItems().map(item => item.text())).toEqual([
        `Établissement${mockedSecondaryInstitutionNode.title}`,
        `Option de formation${mockedDevProgramOptionNode.title}`,
        'Formation ou groupeCible hors de votre périmètre',
      ])
    })

    BddTest().then('it should only preselect the targets available in the scope', () => {
      expect(getAutocomplete().props('modelValue')).toEqual([
        getOption(mockedSecondaryInstitutionNode.id),
        getOption(mockedDevProgramOptionNode.id),
      ])
    })

    BddTest().then('it should display a warning about older targets', () => {
      expect(wrapper.find('[data-testid="activity-older-targets-message"]').exists()).toBe(true)
    })

    BddTest().then('it should preserve out-of-scope targets when selecting another target', async () => {
      await select(
        mockedSecondaryInstitutionNode.id,
        mockedDevProgramOptionNode.id,
        mockedProgramNode.id,
      )

      expect(onAutosave).toHaveBeenLastCalledWith({
        targetInstitutionIds: [mockedSecondaryInstitutionNode.id],
        targetGroupIds: [
          mockedDevProgramOptionNode.id,
          mockedOutOfScopeTargetId,
          mockedProgramNode.id,
        ],
      })
    })
  })

  BddTest().when('the staff selects targets', () => {
    beforeEach(async () => {
      wrapper = mountField()
      await flushPromises()
    })

    BddTest().then('it should save an institution as a target institution', async () => {
      await select(mockedPrimaryInstitutionNode.id)

      expect(onAutosave).toHaveBeenLastCalledWith({
        targetInstitutionIds: [mockedPrimaryInstitutionNode.id],
        targetGroupIds: [],
      })
    })

    BddTest().then('it should save a program as a target group', async () => {
      await select(mockedProgramNode.id)

      expect(onAutosave).toHaveBeenLastCalledWith({
        targetInstitutionIds: [],
        targetGroupIds: [mockedProgramNode.id],
      })
    })

    BddTest().then('it should save a program option as a target group', async () => {
      await select(mockedDevProgramOptionNode.id)

      expect(onAutosave).toHaveBeenLastCalledWith({
        targetInstitutionIds: [],
        targetGroupIds: [mockedDevProgramOptionNode.id],
      })
    })

    BddTest().then('it should save a learner group as a target group', async () => {
      await select(mockedDevStudentGroupNode.id)

      expect(onAutosave).toHaveBeenLastCalledWith({
        targetInstitutionIds: [],
        targetGroupIds: [mockedDevStudentGroupNode.id],
      })
    })

    BddTest().then('it should accept several types simultaneously, including a hierarchy redundancy', async () => {
      await select(
        mockedPrimaryInstitutionNode.id,
        mockedProgramNode.id,
        mockedDevProgramOptionNode.id,
        mockedDevStudentGroupNode.id,
      )

      expect(onAutosave).toHaveBeenLastCalledWith({
        targetInstitutionIds: [mockedPrimaryInstitutionNode.id],
        targetGroupIds: [
          mockedProgramNode.id,
          mockedDevProgramOptionNode.id,
          mockedDevStudentGroupNode.id,
        ],
      })

      expect(getSelectedItems()).toHaveLength(4)
    })
  })

  BddTest().when('the staff removes a selected target', () => {
    beforeEach(async () => {
      wrapper = mountField({
        institutionIds: [mockedPrimaryInstitutionNode.id],
        groupIds: [mockedProgramNode.id],
      })

      await flushPromises()
    })

    BddTest().then('it should reserve space for the delete action on each selected target', () => {
      const targetCards = wrapper.findAllComponents(ActivityTargetCompactCard)
      expect(targetCards).toHaveLength(2)
      targetCards.forEach((targetCard) => {
        expect(targetCard.props('paddingRight')).toBe('xl')
      })
    })

    BddTest().then('it should remove the selected institution and autosave the updated targets', async () => {
      await getDeleteButtons()[0]!.trigger('click')
      await flushPromises()

      expect(onAutosave).toHaveBeenLastCalledWith({
        targetInstitutionIds: [],
        targetGroupIds: [mockedProgramNode.id],
      })

      expect(getSelectedItems()).toHaveLength(1)
    })

    BddTest().then('it should remove the selected group and autosave the updated targets', async () => {
      await getDeleteButtons()[1]!.trigger('click')
      await flushPromises()

      expect(onAutosave).toHaveBeenLastCalledWith({
        targetInstitutionIds: [mockedPrimaryInstitutionNode.id],
        targetGroupIds: [],
      })

      expect(getSelectedItems()).toHaveLength(1)
    })
  })

  BddTest().when('the staff scope cannot be fetched', () => {
    beforeEach(async () => {
      server.use(getStaffScopeErrorHandler)

      wrapper = mountField()
      await flushPromises()
    })

    BddTest().then('it should not render the selector', () => {
      expect(getAutocomplete().exists()).toBe(false)
    })
  })
})
