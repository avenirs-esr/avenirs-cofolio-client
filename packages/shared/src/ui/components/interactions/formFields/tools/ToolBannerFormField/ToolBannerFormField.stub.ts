import type { FileDTO } from '#shared/api/avenir-esr/index'
import type { AddToolForm } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { UpdateToolForm } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import type { PropType } from 'vue'
import { defineComponent } from 'vue'

export const ToolBannerFormFieldStub = defineComponent({
  name: 'ToolBannerFormField',
  props: {
    form: {
      type: Object as PropType<AddToolForm | UpdateToolForm>,
      required: true,
    },
    remoteBanner: {
      type: Object as PropType<FileDTO>,
      required: false
    },
  },
  template: '<div data-testid="tool-banner-form-field-stub" />',
})
