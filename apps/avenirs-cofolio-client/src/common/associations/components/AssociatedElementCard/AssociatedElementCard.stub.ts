import type { PropType } from 'vue'
import type { FeedbackAssociatedElement } from '@/common/associations/types/feedback.types'

export const AssociatedElementCardStub = defineComponent({
  name: 'AssociatedElementCard',
  template: '<div data-testid="associated-element-card-stub"></div>',
  props: {
    feedbackAssociatedElement: {
      type: Object as PropType<FeedbackAssociatedElement>,
      required: true,
    },
  },
})
