import { defineComponent } from 'vue'

export const InstitutionNameStub = defineComponent({
  name: 'InstitutionName',
  props: {
    id: { type: String, required: true },
    name: { type: String, required: true },
    baseRouteName: { type: String, required: false }
  },
  template: '<div data-testid="institution-name-stub" :data-institution-id="id">{{ name }}</div>'
})
