import type { ToolDTO } from '#shared/api/avenir-esr/index'
import type { VueWrapper } from '@vue/test-utils'
import { EToolType } from '#shared/api/avenir-esr/index'
import { useUnsavedChangesGuard } from '#shared/composables/use-unsaved-changes-guard/use-unsaved-changes-guard'
import { useUpdateToolForm } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import { QuerySuspenseStub } from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.stub'
import { FormCancelConfirmButtonsStub } from '#shared/ui/components/interactions/buttons/FormCancelConfirmButtons/FormCancelConfirmButtons.stub'
import { ToolBannerFormFieldStub } from '#shared/ui/components/interactions/formFields/tools/ToolBannerFormField/ToolBannerFormField.stub'
import { ToolDescriptionFormFieldStub } from '#shared/ui/components/interactions/formFields/tools/ToolDescriptionFormField/ToolDescriptionFormField.stub'
import { ToolNameFormFieldStub } from '#shared/ui/components/interactions/formFields/tools/ToolNameFormField/ToolNameFormField.stub'
import { ToolUrlFormFieldStub } from '#shared/ui/components/interactions/formFields/tools/ToolUrlFormField/ToolUrlFormField.stub'
import { ConfirmationModalStub } from '#shared/ui/components/overlay/modals/ConfirmationModal/ConfirmationModal.stub'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { ref, toValue } from 'vue'
import ToolUpdateContainer from './ToolUpdateContainer.vue'

const mockHandleSubmit = vi.fn()
const mockIsDirty = ref(false)
const mockIsFormValid = ref(false)
const mockIsSubmitting = ref(false)

const mockForm = {
  handleSubmit: mockHandleSubmit,
  useStore: () => mockIsDirty,
}

const mockModalOpened = ref(false)
const mockOpenModal = vi.fn()
const mockCloseModal = vi.fn()
const mockConfirm = vi.fn()
const mockCancel = vi.fn()

const mockOnToolUpdated = vi.fn()

vi.mock('#shared/composables/use-update-tool-form/use-update-tool-form', () => ({
  useUpdateToolForm: vi.fn(({ onToolUpdated }) => {
    mockOnToolUpdated.mockImplementation(onToolUpdated)

    return {
      form: mockForm,
      bannerFile: ref(null),
      isFormValid: mockIsFormValid,
      isSubmitting: mockIsSubmitting,
    }
  })
}))

vi.mock('#shared/composables/use-modal/use-modal', () => ({
  useModal: vi.fn(() => ({
    modalOpened: mockModalOpened,
    openModal: mockOpenModal,
    closeModal: mockCloseModal,
  }))
}))

vi.mock('#shared/composables/use-unsaved-changes-guard/use-unsaved-changes-guard', () => ({
  useUnsavedChangesGuard: vi.fn(() => ({
    confirm: mockConfirm,
    cancel: mockCancel,
  }))
}))

BddTest().given('a ToolUpdateContainer component', () => {
  let wrapper: VueWrapper<InstanceType<typeof ToolUpdateContainer>>

  const tool = {
    id: 'tool-id',
    type: EToolType.NATIONAL,
  } as ToolDTO

  const stubs = {
    QuerySuspense: QuerySuspenseStub,
    FormCancelConfirmButtons: FormCancelConfirmButtonsStub,
    ToolNameFormField: ToolNameFormFieldStub,
    ToolBannerFormField: ToolBannerFormFieldStub,
    ToolUrlFormField: ToolUrlFormFieldStub,
    ToolDescriptionFormField: ToolDescriptionFormFieldStub,
    ConfirmationModal: ConfirmationModalStub,
  }

  const mountWith = (props = {
    tool,
    error: null,
    isFetching: false,
  }) => {
    wrapper = mount(ToolUpdateContainer, {
      props,
      global: { stubs },
    })
  }

  const getForm = () => wrapper.find('form')
  const getNameField = () => wrapper.findComponent(ToolNameFormFieldStub)
  const getBannerField = () => wrapper.findComponent(ToolBannerFormFieldStub)
  const getUrlField = () => wrapper.findComponent(ToolUrlFormFieldStub)
  const getDescriptionField = () => wrapper.findComponent(ToolDescriptionFormFieldStub)
  const getButtons = () => wrapper.findComponent(FormCancelConfirmButtonsStub)
  const getConfirmationModal = () => wrapper.findComponent(ConfirmationModalStub)

  beforeEach(() => {
    vi.clearAllMocks()

    mockIsDirty.value = false
    mockIsFormValid.value = false
    mockIsSubmitting.value = false
    mockModalOpened.value = false

    mountWith()
  })

  BddTest().when('the component is mounted', () => {
    BddTest().then('it should initialize the update form with the tool', () => {
      expect(useUpdateToolForm).toHaveBeenCalledTimes(1)

      const options = vi.mocked(useUpdateToolForm).mock.calls[0][0]

      expect(toValue(options.id)).toBe(tool.id)
      expect(toValue(options.isNational)).toBe(true)
      expect(toValue(options.tool)).toEqual(tool)
    })

    BddTest().then('it should give the form to every field', () => {
      expect(getNameField().props('form')).toBe(mockForm)
      expect(getBannerField().props('form')).toBe(mockForm)
      expect(getUrlField().props('form')).toBe(mockForm)
      expect(getDescriptionField().props('form')).toBe(mockForm)
    })

    BddTest().then('it should configure the unsaved changes guard', () => {
      expect(useUnsavedChangesGuard).toHaveBeenCalledWith(expect.objectContaining({
        isDirty: mockIsDirty,
        openModal: mockOpenModal,
        closeModal: mockCloseModal,
      }))
    })

    BddTest().then('it should forward the loading and error states to QuerySuspense', () => {
      const suspense = wrapper.findComponent(QuerySuspenseStub)

      expect(suspense.props()).toMatchObject({
        error: null,
        isLoading: false,
      })
    })

    BddTest().then('it should forward the form state to the buttons', () => {
      expect(getButtons().props()).toMatchObject({
        isSubmitting: false,
        isFormValid: false,
      })
    })

    BddTest().then('it should configure the confirmation modal', () => {
      expect(getConfirmationModal().props('opened')).toBe(false)
      expect(getConfirmationModal().props('description')).toBeTruthy()
    })
  })

  BddTest().when('the tool is not national', () => {
    beforeEach(async () => {
      await wrapper.setProps({
        tool: {
          ...tool,
          type: EToolType.LOCAL,
        },
      })
    })

    BddTest().then('it should initialize the form as a non-national tool', () => {
      const options = vi.mocked(useUpdateToolForm).mock.calls[0][0]

      expect(toValue(options.isNational)).toBe(false)
    })
  })

  BddTest().when('the tool is undefined', () => {
    beforeEach(async () => {
      await wrapper.setProps({ tool: undefined })
    })

    BddTest().then('it should initialize the form without a tool id', () => {
      const options = vi.mocked(useUpdateToolForm).mock.calls[0][0]

      expect(toValue(options.id)).toBeUndefined()
      expect(toValue(options.tool)).toBeUndefined()
    })
  })

  BddTest().when('the form is valid and submitting', () => {
    beforeEach(async () => {
      mockIsFormValid.value = true
      mockIsSubmitting.value = true

      await flushPromises()
    })

    BddTest().then('it should forward the state to the buttons', () => {
      expect(getButtons().props()).toMatchObject({
        isFormValid: true,
        isSubmitting: true,
      })
    })
  })

  BddTest().when('the form is submitted', () => {
    beforeEach(async () => {
      await getForm().trigger('submit')
    })

    BddTest().then('it should submit the form', () => {
      expect(mockHandleSubmit).toHaveBeenCalledTimes(1)
    })
  })

  BddTest().when('the submit button is clicked', () => {
    beforeEach(() => {
      getButtons().vm.$emit('submit')
    })

    BddTest().then('it should submit the form', () => {
      expect(mockHandleSubmit).toHaveBeenCalledTimes(1)
    })
  })

  BddTest().when('the cancel button is clicked', () => {
    beforeEach(() => {
      getButtons().vm.$emit('cancel')
    })

    BddTest().then('it should emit cancel', () => {
      expect(wrapper.emitted('cancel')).toHaveLength(1)
    })
  })

  BddTest().when('the tool is updated', () => {
    beforeEach(() => {
      mockOnToolUpdated()
    })

    BddTest().then('it should emit updated', () => {
      expect(wrapper.emitted('updated')).toHaveLength(1)
    })
  })

  BddTest().when('the confirmation modal is closed', () => {
    beforeEach(() => {
      getConfirmationModal().vm.$emit('close')
    })

    BddTest().then('it should cancel the unsaved changes confirmation', () => {
      expect(mockCancel).toHaveBeenCalledTimes(1)
    })
  })

  BddTest().when('the confirmation modal is confirmed', () => {
    beforeEach(() => {
      getConfirmationModal().vm.$emit('confirm')
    })

    BddTest().then('it should confirm the unsaved changes', () => {
      expect(mockConfirm).toHaveBeenCalledTimes(1)
    })
  })
})
