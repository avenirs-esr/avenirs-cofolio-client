import type { FileDTO } from '#shared/api/avenir-esr/index'
import type { UpdateToolFormData } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import type { VueWrapper } from '@vue/test-utils'
import { createFormFieldTestWrapper } from '#shared/test-utils/unit'
import { ToolFormDataBannerAction } from '#shared/types/forms.types'
import { ImageUploadStub } from '#shared/ui/components/interactions/files/ImageUpload/ImageUpload.stub'
import ToolBannerFormField from '#shared/ui/components/interactions/formFields/tools/ToolBannerFormField/ToolBannerFormField.vue'
import { BANNER_RATIO } from '#shared/utils/image.config'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'

const props = {
  modelValue: null,
  remoteBanner: { url: '/test/banner.jpg', fileName: 'banner.jpg' } as FileDTO,
}
const propsWithoutRemote = {
  modelValue: null,
}

const TestWrapperWithoutBanner = createFormFieldTestWrapper<UpdateToolFormData, 'bannerAction'>({
  formFieldComponent: ToolBannerFormField,
  fieldName: 'bannerAction',
  defaultValue: ToolFormDataBannerAction.NONE,
  extraProps: propsWithoutRemote,
})

const TestWrapper = createFormFieldTestWrapper<UpdateToolFormData, 'bannerAction'>({
  formFieldComponent: ToolBannerFormField,
  fieldName: 'bannerAction',
  defaultValue: ToolFormDataBannerAction.NONE,
  extraProps: props,
})

BddTest().given('a ToolBannerFormField component', () => {
  let wrapper: VueWrapper<InstanceType<typeof TestWrapper>>

  const stubs = {
    ImageUpload: ImageUploadStub,
  }

  const getFieldValue = () => wrapper.vm.form.state.values.bannerAction
  const getImageUpload = () => wrapper.findComponent(ImageUploadStub)

  beforeEach(() => {
    wrapper = mount(TestWrapper, { global: { stubs } })
  })

  BddTest().when('the component is mounted', () => {
    BddTest().then('it should configure the image upload', () => {
      expect(getImageUpload().props()).toMatchObject({
        modelValue: null,
        aspectRatio: BANNER_RATIO,
      })

      expect(getImageUpload().attributes('data-testid')).toBe('add-tool-banner-upload')
    })

    BddTest().then('it should start with the NONE action', () => {
      expect(getFieldValue()).toBe(ToolFormDataBannerAction.NONE)
    })

    BddTest().then('it should display the translated label', () => {
      expect(wrapper.text()).toBeTruthy()
    })

    BddTest().then('it should pass the remote banner as default image', () => {
      expect(getFieldValue()).toBe(ToolFormDataBannerAction.NONE)
      expect(getImageUpload().props('defaultImageUrl')).toBe(props.remoteBanner.url)
      expect(getImageUpload().props('defaultImageName')).toBe(props.remoteBanner.fileName)
    })
  })

  BddTest().when('the image upload emits a new file', () => {
    beforeEach(() => {
      const imageUpload = getImageUpload()
      expect(imageUpload.props('onUpdate')).toBeDefined()
      imageUpload.props('onUpdate')!()
    })

    BddTest().then('it should set the action to UPDATE', async () => {
      await vi.waitFor(() => {
        expect(getFieldValue()).toBe(ToolFormDataBannerAction.UPDATE)
      })
    })
  })

  BddTest().when('the image is deleted', () => {
    beforeEach(() => {
      const imageUpload = getImageUpload()
      expect(imageUpload.props('onDeleteImage')).toBeDefined()
      imageUpload.props('onDeleteImage')!()
    })

    BddTest().then('it should set the action to DELETE', async () => {
      await vi.waitFor(() => {
        expect(getFieldValue()).toBe(ToolFormDataBannerAction.DELETE)
      })
    })
  })

  BddTest().when('a local file is uploaded then removed without a remote banner', () => {
    beforeEach(() => {
      wrapper = mount(TestWrapperWithoutBanner, { global: { stubs } })
      const imageUpload = getImageUpload()
      imageUpload.props('onUpdate')!()
      imageUpload.props('onDeleteImage')!()
    })

    BddTest().then('it should reset the action to NONE (no delete call expected)', async () => {
      await vi.waitFor(() => {
        expect(getFieldValue()).toBe(ToolFormDataBannerAction.NONE)
      })
    })
  })

  BddTest().when('the banner is removed while a remote banner exists', () => {
    beforeEach(() => {
      wrapper = mount(TestWrapper, { global: { stubs } })
    })
    BddTest().then('it should set the action to DELETE', async () => {
      getImageUpload().props('onDeleteImage')!()
      await vi.waitFor(() => {
        expect(getFieldValue()).toBe(ToolFormDataBannerAction.DELETE)
      })
    })
  })
})
