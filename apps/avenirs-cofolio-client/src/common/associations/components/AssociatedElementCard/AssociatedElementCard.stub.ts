import type { PropType } from 'vue'
import type { DetailedAssociatedElement } from '@/common/associations/types/associations.types'

export const AssociatedElementCardStub = defineComponent({
  name: 'AssociatedElementCard',
  template: '<div data-testid="associated-element-card-stub"></div>',
  props: {
    associatedElement: {
      type: Object as PropType<DetailedAssociatedElement>,
      required: true,
    },
  },
})
