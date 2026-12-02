import type { ToolFormData } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { AvSelectOptionGroup } from '@avenirs-esr/avenirs-dsav'
import type { VueWrapper } from '@vue/test-utils'
import {
  accessHandlers,
  getStaffScopeInstitutionsErrorHandler,
  getStaffScopeInstitutionsOnlyPrimaryHandler,
  getStaffScopeInstitutionsOnlySecondaryHandler,
} from '#shared/__mocks__/msw/handlers/access.handlers'
import { server } from '#shared/__mocks__/msw/server'
import { EToolType } from '#shared/api/avenir-esr/index'
import { createFormFieldTestWrapper, mountComponent } from '#shared/test-utils/unit'
import { QuerySuspenseStub } from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.stub'
import ToolInstitutionFormField from '#shared/ui/components/interactions/formFields/tools/ToolInstitutionFormField/ToolInstitutionFormField.vue'
import { AvMessageStub, AvSelectStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { nextTick } from 'vue'

const TestWrapper = createFormFieldTestWrapper<ToolFormData, 'institutionId'>({
  formFieldComponent: ToolInstitutionFormField,
  fieldName: 'institutionId',
  defaultValue: '',
})

BddTest().given('a ToolInstitutionFormField component', () => {
  let wrapper: VueWrapper<InstanceType<typeof TestWrapper>>

  const stubs = {
    AvSelect: AvSelectStub,
    QuerySuspense: QuerySuspenseStub,
    AvMessage: AvMessageStub,
  }

  const getSelect = () => wrapper.findComponent(AvSelectStub) as VueWrapper<InstanceType<typeof AvSelectStub>>
  const getForm = () => wrapper.findComponent(ToolInstitutionFormField).props('form')
  const getOptions = () => getSelect().props('options') as AvSelectOptionGroup[]

  const mountWith = async (primaryCount = 20, secondaryCount = 20) => {
    wrapper = mountComponent(TestWrapper, {
      global: { stubs },
    })

    await vi.waitFor(() => {
      const options = getOptions()

      expect(options).toHaveLength(2)
      expect(options[0]?.children).toHaveLength(primaryCount)
      expect(options[1]?.children).toHaveLength(secondaryCount)
    })
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted', () => {
    beforeEach(async () => {
      server.use(...accessHandlers)
      await mountWith()
    })

    BddTest().then('it should render AvSelect', () => {
      expect(getSelect().exists()).toBe(true)
    })

    BddTest().then('it should render the expected label', () => {
      expect(getSelect().props('label')).toBe('Périmètre et établissement\u00A0*')
    })

    BddTest().then('it should render the expected placeholder', () => {
      expect(getSelect().props('placeholder')).toBe('Choisissez un établissement')
    })

    BddTest().then('it should render the select with full width', () => {
      expect(getSelect().props('width')).toBe('100%')
    })

    BddTest().then('it should render regional and local institution groups', () => {
      expect(getOptions()).toEqual([
        expect.objectContaining({
          id: EToolType.REGIONAL,
          label: 'Régional',
          children: expect.arrayContaining([
            expect.objectContaining({
              value: 'primary-institution-0',
              label: 'Établissement primary 0',
            }),
          ]),
        }),
        expect.objectContaining({
          id: EToolType.LOCAL,
          label: 'Local',
          children: expect.arrayContaining([
            expect.objectContaining({
              value: 'secondary-institution-0',
              label: 'Établissement secondary 0',
            }),
          ]),
        }),
      ])
    })

    BddTest().then('it should enable the select when institutions are available', () => {
      expect(getSelect().props('disabled')).toBe(false)
    })

    BddTest().then('it should expose the expected data-testid', () => {
      expect(getSelect().attributes('data-testid')).toBe('add-tool-institution-select')
    })
  })

  BddTest().when('the user selects a regional institution', () => {
    beforeEach(async () => {
      server.use(...accessHandlers)
      await mountWith()

      vi.spyOn(getForm(), 'setFieldValue')

      getSelect().vm.$emit('update:modelValue', {
        value: 'primary-institution-0',
        label: 'Établissement primary 0',
      })

      await nextTick()
    })

    BddTest().then('it should update the selected option', () => {
      expect(getSelect().props('modelValue')).toEqual({
        value: 'primary-institution-0',
        label: 'Établissement primary 0',
      })
    })

    BddTest().then('it should update the form field value', () => {
      expect(getForm().setFieldValue).toHaveBeenCalledWith(
        'institutionId',
        'primary-institution-0',
      )
    })
  })

  BddTest().when('the user selects a local institution', () => {
    beforeEach(async () => {
      server.use(...accessHandlers)
      await mountWith()

      vi.spyOn(getForm(), 'setFieldValue')

      getSelect().vm.$emit('update:modelValue', {
        value: 'secondary-institution-0',
        label: 'Établissement secondary 0',
      })

      await nextTick()
    })

    BddTest().then('it should update the selected option', () => {
      expect(getSelect().props('modelValue')).toEqual({
        value: 'secondary-institution-0',
        label: 'Établissement secondary 0',
      })
    })

    BddTest().then('it should update the form field value', () => {
      expect(getForm().setFieldValue).toHaveBeenCalledWith(
        'institutionId',
        'secondary-institution-0',
      )
    })
  })

  BddTest().when('only primary institutions are available', () => {
    beforeEach(async () => {
      server.use(getStaffScopeInstitutionsOnlyPrimaryHandler)
      await mountWith(20, 0)
    })

    BddTest().then('it should render the primary institutions', () => {
      expect(getOptions()[0]?.children).toHaveLength(20)
    })

    BddTest().then('it should render an empty local group', () => {
      expect(getOptions()[1]?.children).toHaveLength(0)
    })

    BddTest().then('it should enable the select', () => {
      expect(getSelect().props('disabled')).toBe(false)
    })
  })

  BddTest().when('only secondary institutions are available', () => {
    beforeEach(async () => {
      server.use(getStaffScopeInstitutionsOnlySecondaryHandler)
      await mountWith(0, 20)
    })

    BddTest().then('it should render an empty regional group', () => {
      expect(getOptions()[0]?.children).toHaveLength(0)
    })

    BddTest().then('it should render the secondary institutions', () => {
      expect(getOptions()[1]?.children).toHaveLength(20)
    })

    BddTest().then('it should enable the select', () => {
      expect(getSelect().props('disabled')).toBe(false)
    })
  })

  BddTest().when('the institutions request fails', () => {
    beforeEach(async () => {
      server.use(getStaffScopeInstitutionsErrorHandler)
      await mountWith(0, 0)
    })

    BddTest().then('it should render empty institution groups', () => {
      expect(getOptions()).toEqual([
        {
          id: EToolType.REGIONAL,
          label: 'Régional',
          children: [],
        },
        {
          id: EToolType.LOCAL,
          label: 'Local',
          children: [],
        },
      ])
    })

    BddTest().then('it should disable the select', () => {
      expect(getSelect().props('disabled')).toBe(true)
    })
  })
})
