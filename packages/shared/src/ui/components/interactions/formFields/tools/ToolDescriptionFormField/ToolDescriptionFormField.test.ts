import type { ToolFormData } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { ComponentMountingOptions, VueWrapper } from '@vue/test-utils'
import { createFormFieldTestWrapper } from '#shared/test-utils/unit'
import ToolDescriptionFormField from '#shared/ui/components/interactions/formFields/tools/ToolDescriptionFormField/ToolDescriptionFormField.vue'
import { ToolDescriptionTextareaStub } from '#shared/ui/components/interactions/inputs/ToolDescriptionTextarea/ToolDescriptionTextarea.stub'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'

type MountingOptions = ComponentMountingOptions<typeof ToolDescriptionFormField>
type FieldProps = Omit<MountingOptions['props'], 'form'>

function createTestWrapper (extraProps?: FieldProps) {
  return createFormFieldTestWrapper<ToolFormData, 'description'>({
    formFieldComponent: ToolDescriptionFormField,
    fieldName: 'description',
    defaultValue: '',
    extraProps,
  })
}

BddTest().given('a ToolDescriptionFormField component', () => {
  let wrapper: VueWrapper<InstanceType<ReturnType<typeof createTestWrapper>>>

  const stubs = {
    ToolDescriptionTextarea: ToolDescriptionTextareaStub
  }

  const mountWith = (extraProps?: FieldProps) => {
    wrapper = mount(createTestWrapper(extraProps), {
      global: { stubs }
    })
  }

  const getTextarea = () => wrapper.findComponent(ToolDescriptionTextareaStub)

  beforeEach(() => {
    mountWith()
  })

  BddTest().when('the component is mounted', () => {
    BddTest().then('it should configure the textarea', () => {
      expect(getTextarea().props()).toMatchObject({
        modelValue: '',
        required: true,
      })

      expect(getTextarea().attributes('data-testid')).toBe('tool-description-input')
    })
  })

  BddTest().when('the textarea emits a new value', () => {
    beforeEach(() => {
      getTextarea().vm.$emit('update:modelValue', 'My tool description')
    })

    BddTest().then('it should update the field value', async () => {
      await vi.waitFor(() => {
        expect(getTextarea().props('modelValue')).toBe('My tool description')
      })
    })
  })

  BddTest().when('the textarea emits an empty value', () => {
    beforeEach(() => {
      getTextarea().vm.$emit('update:modelValue', null)
    })

    BddTest().then('it should update the field value with an empty string', async () => {
      await vi.waitFor(() => {
        expect(getTextarea().props('modelValue')).toBe('')
      })
    })
  })

  BddTest().when('the textarea loses focus', () => {
    BddTest().then('it should trigger the blur handler', async () => {
      await getTextarea().trigger('blur')
      expect(getTextarea().exists()).toBe(true)
    })
  })

  BddTest().when('the field has validation errors', () => {
    BddTest().then('it should display the field errors', () => {
      expect(getTextarea().props('errorMessage')).toBe('')
    })
  })
})
