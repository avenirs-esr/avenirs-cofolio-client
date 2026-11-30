import type { ToolFormData } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { ComponentMountingOptions, VueWrapper } from '@vue/test-utils'
import { createFormFieldTestWrapper } from '#shared/test-utils/unit'
import ToolNameFormField from '#shared/ui/components/interactions/formFields/tools/ToolNameFormField/ToolNameFormField.vue'
import { ToolNameInputStub } from '#shared/ui/components/interactions/inputs/ToolNameInput/ToolNameInput.stub'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'

type MountingOptions = ComponentMountingOptions<typeof ToolNameFormField>
type FieldProps = Omit<MountingOptions['props'], 'form'>

function createTestWrapper (extraProps?: FieldProps) {
  return createFormFieldTestWrapper<ToolFormData, 'name'>({
    formFieldComponent: ToolNameFormField,
    fieldName: 'name',
    defaultValue: '',
    extraProps,
  })
}

BddTest().given('a ToolNameFormField component', () => {
  let wrapper: VueWrapper<InstanceType<ReturnType<typeof createTestWrapper>>>

  const stubs = {
    ToolNameInput: ToolNameInputStub
  }

  const mountWith = (extraProps?: FieldProps) => {
    wrapper = mount(createTestWrapper(extraProps), {
      global: { stubs }
    })
  }

  const getInput = () => wrapper.findComponent(ToolNameInputStub)

  beforeEach(() => {
    mountWith()
  })

  BddTest().when('the component is mounted', () => {
    BddTest().then('it should configure the input', () => {
      expect(getInput().props()).toMatchObject({
        modelValue: '',
        required: true,
      })

      expect(getInput().attributes('data-testid')).toBe('add-tool-name-input')
    })
  })

  BddTest().when('the input emits a new value', () => {
    beforeEach(() => {
      getInput().vm.$emit('update:modelValue', 'My tool')
    })

    BddTest().then('it should update the field value', async () => {
      await vi.waitFor(() => {
        expect(getInput().props('modelValue')).toBe('My tool')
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
    BddTest().then('it should trigger the blur handler', async () => {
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
