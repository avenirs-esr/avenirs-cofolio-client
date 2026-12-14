import { defineComponent } from 'vue'

export const InstitutionsTableStub = defineComponent({
  name: 'InstitutionsTable',
  props: {
    isPrimary: {
      type: Boolean,
      default: false
    },
    baseRouteName: { type: String, required: false }
  },
  template: '<div data-testid="institutions-table-stub"></div>'
})
