import type { VueWrapper } from '@vue/test-utils'
import { useAddToolForm } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import { useUnsavedChangesGuard } from '#shared/composables/use-unsaved-changes-guard/use-unsaved-changes-guard'
import { ToolBannerFormFieldStub } from '#shared/ui/components/interactions/formFields/tools/ToolBannerFormField/ToolBannerFormField.stub'
import { ToolDescriptionFormFieldStub } from '#shared/ui/components/interactions/formFields/tools/ToolDescriptionFormField/ToolDescriptionFormField.stub'
import { ToolInstitutionFormFieldStub } from '#shared/ui/components/interactions/formFields/tools/ToolInstitutionFormField/ToolInstitutionFormField.stub'
import { ToolNameFormFieldStub } from '#shared/ui/components/interactions/formFields/tools/ToolNameFormField/ToolNameFormField.stub'
import { ToolUrlFormFieldStub } from '#shared/ui/components/interactions/formFields/tools/ToolUrlFormField/ToolUrlFormField.stub'
import AddToolDrawer from '#shared/ui/components/overlay/drawers/AddToolDrawer/AddToolDrawer.vue'
import { DrawerStub } from '#shared/ui/components/overlay/drawers/Drawer/Drawer.stub'
import { ConfirmationModalStub } from '#shared/ui/components/overlay/modals/ConfirmationModal/ConfirmationModal.stub'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { FormCancelConfirmButtonsStub } from '@avenirs-esr/shared'
import { flushPromises, mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { ref } from 'vue'

const mockHandleSubmit = vi.fn()
const mockReset = vi.fn()
const mockIsDirty = ref(false)
const mockIsFormValid = ref(false)
const mockIsSubmitting = ref(false)

const mockForm = {
  handleSubmit: mockHandleSubmit,
  reset: mockReset,
  useStore: () => mockIsDirty,
}

const mockModalOpened = ref(false)
const mockOpenModal = vi.fn()
const mockCloseModal = vi.fn()

const mockCanLeave = vi.fn()
const mockConfirm = vi.fn()
const mockCancel = vi.fn()

const mockOnToolAdded = vi.fn()

vi.mock('#shared/composables/use-add-tool-form/use-add-tool-form', () => ({
  useAddToolForm: vi.fn(({ onToolAdded }) => {
    mockOnToolAdded.mockImplementation(onToolAdded)

    return {
      form: mockForm,
      isFormValid: mockIsFormValid,
      isSubmitting: mockIsSubmitting,
    }
  }),
}))

vi.mock('#shared/composables/use-modal/use-modal', () => ({
  useModal: vi.fn(() => ({
    modalOpened: mockModalOpened,
    openModal: mockOpenModal,
    closeModal: mockCloseModal,
  })),
}))

vi.mock('#shared/composables/use-unsaved-changes-guard/use-unsaved-changes-guard', () => ({
  useUnsavedChangesGuard: vi.fn(() => ({
    canLeave: mockCanLeave,
    confirm: mockConfirm,
    cancel: mockCancel,
  })),
}))

BddTest().given('an AddToolDrawer component', () => {
  let wrapper: VueWrapper<InstanceType<typeof AddToolDrawer>>

  const stubs = {
    Drawer: DrawerStub,
    ConfirmationModal: ConfirmationModalStub,
    FormCancelConfirmButtons: FormCancelConfirmButtonsStub,
    ToolNameFormField: ToolNameFormFieldStub,
    ToolBannerFormField: ToolBannerFormFieldStub,
    ToolDescriptionFormField: ToolDescriptionFormFieldStub,
    ToolInstitutionFormField: ToolInstitutionFormFieldStub,
    ToolUrlFormField: ToolUrlFormFieldStub,
  }

  const mountWith = (props = {
    show: true,
    isNational: false,
  }) => {
    wrapper = mount(AddToolDrawer, {
      props,
      global: { stubs },
    })
  }

  const getDrawer = () => wrapper.findComponent(DrawerStub)
  const getForm = () => wrapper.find('form')
  const getNameField = () => wrapper.findComponent(ToolNameFormFieldStub)
  const getBannerField = () => wrapper.findComponent(ToolBannerFormFieldStub)
  const getDescriptionField = () => wrapper.findComponent(ToolDescriptionFormFieldStub)
  const getInstitutionField = () => wrapper.findComponent(ToolInstitutionFormFieldStub)
  const getUrlField = () => wrapper.findComponent(ToolUrlFormFieldStub)
  const getButtons = () => wrapper.findComponent(FormCancelConfirmButtonsStub)
  const getConfirmationModal = () => wrapper.findComponent(ConfirmationModalStub)

  beforeEach(() => {
    vi.clearAllMocks()

    mockIsDirty.value = false
    mockIsFormValid.value = false
    mockIsSubmitting.value = false
    mockModalOpened.value = false

    mockCanLeave.mockResolvedValue(true)

    mountWith()
  })

  BddTest().when('the component is mounted', () => {
    BddTest().then('it should initialize the add form as a local tool', () => {
      expect(useAddToolForm).toHaveBeenCalledWith({
        isNational: false,
        onToolAdded: expect.any(Function),
      })
    })

    BddTest().then('it should give the form to every field', () => {
      expect(getInstitutionField().props('form')).toBe(mockForm)
      expect(getNameField().props('form')).toBe(mockForm)
      expect(getBannerField().props('form')).toBe(mockForm)
      expect(getDescriptionField().props('form')).toBe(mockForm)
      expect(getUrlField().props('form')).toBe(mockForm)
    })

    BddTest().then('it should configure the unsaved changes guard', () => {
      expect(useUnsavedChangesGuard).toHaveBeenCalledWith({
        isDirty: mockIsDirty,
        openModal: mockOpenModal,
        closeModal: mockCloseModal,
      })
    })

    BddTest().then('it should display the drawer', () => {
      expect(getDrawer().props('show')).toBe(true)
      expect(getDrawer().props('ariaLabel')).toBeTruthy()
    })

    BddTest().then('it should display the institution field for a local tool', () => {
      expect(getInstitutionField().exists()).toBe(true)
    })

    BddTest().then('it should forward the form state to the buttons', () => {
      expect(getButtons().props()).toMatchObject({
        isFormValid: false,
        isSubmitting: false,
      })
    })

    BddTest().then('it should configure the confirmation modal', () => {
      expect(getConfirmationModal().props('opened')).toBe(false)
      expect(getConfirmationModal().props('description')).toBeTruthy()
    })
  })

  BddTest().when('the component is mounted for a national tool', () => {
    beforeEach(() => {
      mountWith({
        show: true,
        isNational: true,
      })
    })

    BddTest().then('it should initialize the add form as a national tool', () => {
      expect(useAddToolForm).toHaveBeenLastCalledWith({
        isNational: true,
        onToolAdded: expect.any(Function),
      })
    })

    BddTest().then('it should not display the institution field', () => {
      expect(getInstitutionField().exists()).toBe(false)
    })
  })

  BddTest().when('the drawer visibility changes', () => {
    beforeEach(async () => {
      await wrapper.setProps({ show: false })
    })

    BddTest().then('it should forward the visibility to the drawer', () => {
      expect(getDrawer().props('show')).toBe(false)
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

  BddTest().when('the cancel button is clicked and the user can leave', () => {
    beforeEach(async () => {
      getButtons().vm.$emit('cancel')
      await flushPromises()
    })

    BddTest().then('it should check whether the user can leave', () => {
      expect(mockCanLeave).toHaveBeenCalledTimes(1)
    })

    BddTest().then('it should reset the form', () => {
      expect(mockReset).toHaveBeenCalledTimes(1)
    })

    BddTest().then('it should emit close', () => {
      expect(wrapper.emitted('close')).toHaveLength(1)
    })
  })

  BddTest().when('the cancel button is clicked and the user cannot leave', () => {
    beforeEach(async () => {
      mockCanLeave.mockResolvedValue(false)

      getButtons().vm.$emit('cancel')
      await flushPromises()
    })

    BddTest().then('it should not reset the form', () => {
      expect(mockReset).not.toHaveBeenCalled()
    })

    BddTest().then('it should not emit close', () => {
      expect(wrapper.emitted('close')).toBeUndefined()
    })
  })

  BddTest().when('the drawer close event is triggered', () => {
    beforeEach(async () => {
      getDrawer().vm.$emit('close')
      await flushPromises()
    })

    BddTest().then('it should check whether the user can leave', () => {
      expect(mockCanLeave).toHaveBeenCalledTimes(1)
    })

    BddTest().then('it should close the drawer', () => {
      expect(wrapper.emitted('close')).toHaveLength(1)
    })
  })

  BddTest().when('the user cannot leave and closes the drawer', () => {
    beforeEach(async () => {
      mockCanLeave.mockResolvedValue(false)

      getDrawer().vm.$emit('close')
      await flushPromises()
    })

    BddTest().then('it should not close the drawer', () => {
      expect(wrapper.emitted('close')).toBeUndefined()
      expect(mockReset).not.toHaveBeenCalled()
    })
  })

  BddTest().when('the drawer is closed', () => {
    let previousForm: Element

    beforeEach(async () => {
      previousForm = getForm().element

      getButtons().vm.$emit('cancel')
      await flushPromises()
    })

    BddTest().then('it should reset the form', () => {
      expect(mockReset).toHaveBeenCalledTimes(1)
    })

    BddTest().then('it should recreate the form', () => {
      expect(getForm().element).not.toBe(previousForm)
    })
  })

  BddTest().when('the tool is successfully added', () => {
    beforeEach(() => {
      mockOnToolAdded()
    })

    BddTest().then('it should reset the form', () => {
      expect(mockReset).toHaveBeenCalledTimes(1)
    })

    BddTest().then('it should emit close', () => {
      expect(wrapper.emitted('close')).toHaveLength(1)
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
