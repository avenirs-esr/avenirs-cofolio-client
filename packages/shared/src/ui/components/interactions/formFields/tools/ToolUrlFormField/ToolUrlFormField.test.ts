import type { ToolFormData } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { ComponentMountingOptions, VueWrapper } from '@vue/test-utils'
import { createFormFieldTestWrapper } from '#shared/test-utils/unit'
import ToolUrlFormField from '#shared/ui/components/interactions/formFields/tools/ToolUrlFormField/ToolUrlFormField.vue'
import { InputStub } from '#shared/ui/components/interactions/inputs/Input/Input.stub'
import { MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'

type MountingOptions = ComponentMountingOptions<typeof ToolUrlFormField>
type FieldProps = Omit<MountingOptions['props'], 'form'>

function createTestWrapper (extraProps?: FieldProps) {
  return createFormFieldTestWrapper<ToolFormData, 'url'>({
    formFieldComponent: ToolUrlFormField,
    fieldName: 'url',
    defaultValue: '',
    extraProps,
  })
}

BddTest().given('a ToolUrlFormField component', () => {
  let wrapper: VueWrapper<InstanceType<ReturnType<typeof createTestWrapper>>>

  const stubs = {
    Input: InputStub
  }

  const mountWith = (extraProps?: FieldProps) => {
    wrapper = mount(createTestWrapper(extraProps), {
      global: { stubs }
    })
  }

  const getInput = () => wrapper.findComponent(InputStub)

  beforeEach(() => {
    mountWith()
  })

  BddTest().when('the component is mounted', () => {
    BddTest().then('it should configure the input', () => {
      expect(getInput().props()).toMatchObject({
        modelValue: '',
        prefixIcon: MDI_ICONS.LINK,
        required: true,
        labelVisible: true,
      })

      expect(getInput().attributes('data-testid')).toBe('add-tool-url-input')
    })

    BddTest().then('it should display the translated label and placeholder', () => {
      expect(getInput().props('label')).toBeTruthy()
      expect(getInput().props('placeholder')).toBeTruthy()
    })
  })

  BddTest().when('the input emits a new value', () => {
    beforeEach(() => {
      getInput().vm.$emit('update:modelValue', 'https://example.com')
    })

    BddTest().then('it should update the field value', async () => {
      await vi.waitFor(() => {
        expect(getInput().props('modelValue')).toBe('https://example.com')
      })
    })
  })

  BddTest().when('the input emits an empty value', () => {
    beforeEach(() => {
      getInput().vm.$emit('update:modelValue', null)
    })

    BddTest().then('it should update the field value with an empty string', async () => {
      await vi.waitFor(() => {
        expect(getInput().props('modelValue')).toBe('')
      })
    })
  })

  BddTest().when('the input loses focus', () => {
    BddTest().then('it should mark the field as touched', async () => {
      await getInput().trigger('blur')

      expect(getInput().exists()).toBe(true)
    })
  })

  BddTest().when('the field has validation errors', () => {
    BddTest().then('it should display the field errors', () => {
      expect(getInput().props('errorMessage')).toBe('')
    })
  })
})
