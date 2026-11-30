import type { ToolFormData } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { ComponentMountingOptions, VueWrapper } from '@vue/test-utils'
import { createFormFieldTestWrapper } from '#shared/test-utils/unit'
import { ImageUploadStub } from '#shared/ui/components/interactions/files/ImageUpload/ImageUpload.stub'
import ToolBannerFormField from '#shared/ui/components/interactions/formFields/tools/ToolBannerFormField/ToolBannerFormField.vue'
import { BANNER_RATIO } from '#shared/utils/image.config'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'

type MountingOptions = ComponentMountingOptions<typeof ToolBannerFormField>
type FieldProps = Omit<MountingOptions['props'], 'form'>

function createTestWrapper (extraProps?: FieldProps) {
  return createFormFieldTestWrapper<ToolFormData, 'banner'>({
    formFieldComponent: ToolBannerFormField,
    fieldName: 'banner',
    defaultValue: null,
    extraProps,
  })
}

BddTest().given('a ToolBannerFormField component', () => {
  let wrapper: VueWrapper<InstanceType<ReturnType<typeof createTestWrapper>>>

  const stubs = {
    ImageUpload: ImageUploadStub
  }

  const mountWith = (extraProps?: FieldProps) => {
    wrapper = mount(createTestWrapper(extraProps), {
      global: { stubs }
    })
  }

  const getImageUpload = () => wrapper.findComponent(ImageUploadStub)

  beforeEach(() => {
    mountWith()
  })

  BddTest().when('the component is mounted', () => {
    BddTest().then('it should configure the image upload', () => {
      expect(getImageUpload().props()).toMatchObject({
        modelValue: null,
        aspectRatio: BANNER_RATIO,
      })

      expect(getImageUpload().attributes('data-testid')).toBe('add-tool-banner-upload')
    })

    BddTest().then('it should display the translated label', () => {
      expect(wrapper.text()).toBeTruthy()
    })
  })

  BddTest().when('the image upload emits a new file', () => {
    const file = new File(['banner'], 'banner.png', { type: 'image/png' })

    beforeEach(() => {
      const imageUpload = getImageUpload()
      expect(imageUpload.props('onUpdate')).toBeDefined()
      imageUpload.props('onUpdate')!(file)
    })

    BddTest().then('it should update the field value', async () => {
      await vi.waitFor(() => {
        expect(getImageUpload().props('modelValue')).toBe(file)
      })
    })
  })

  BddTest().when('the image is deleted', () => {
    beforeEach(() => {
      const imageUpload = getImageUpload()
      expect(imageUpload.props('onDeleteImage')).toBeDefined()
      imageUpload.props('onDeleteImage')!()
    })

    BddTest().then('it should reset the field value', async () => {
      await vi.waitFor(() => {
        expect(getImageUpload().props('modelValue')).toBe(null)
      })
    })
  })
})
