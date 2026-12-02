import type { AddToolForm } from '#shared/composables/use-add-tool-form/use-add-tool-form'
import type { PropType } from 'vue'
import { defineComponent } from 'vue'

export const ToolInstitutionFormFieldStub = defineComponent({
  name: 'ToolInstitutionFormField',
  props: {
    form: {
      type: Object as PropType<AddToolForm>,
      required: true,
    },
  },
  template: '<div data-testid="tool-institution-form-field-stub" />',
})
