import type { AddToolForm } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { UpdateToolForm } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import type { PropType } from 'vue'
import { defineComponent } from 'vue'

export const ToolNameFormFieldStub = defineComponent({
  name: 'ToolNameFormField',
  props: {
    form: {
      type: Object as PropType<AddToolForm | UpdateToolForm>,
      required: true,
    },
  },
  template: '<div data-testid="tool-name-form-field-stub" />',
})
