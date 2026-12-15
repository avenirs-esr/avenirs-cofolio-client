import type { PropType } from 'vue'
import type { DetailedAssociatedElement } from '@/common/associations/types/associations.types'

export const AssociatedElementDetailsDrawerStub = defineComponent({
  name: 'AssociatedElementDetailsDrawer',
  template: '<div data-testid="associated-element-details-drawer-stub"></div>',
  props: {
    associatedElement: {
      type: Object as PropType<DetailedAssociatedElement>,
      required: true,
    },
  },
  emits: ['close'],
})
