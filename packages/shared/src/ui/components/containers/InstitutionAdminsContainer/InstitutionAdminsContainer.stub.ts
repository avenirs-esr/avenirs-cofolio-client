import { defineComponent } from 'vue'

export const InstitutionAdminsContainerStub = defineComponent({
  name: 'InstitutionAdminsContainer',
  props: {
    id: {
      type: String,
      required: true,
    },
  },
  template: '<div data-testid="institution-admins-container"></div>'
})
