import type { PropType } from 'vue'
import type { AssociatedActivityCardProps } from '@/features/student/associations/components/cards/AssociatedActivityCard/AssociatedActivityCard.vue'
import { AvInteractivePropsStub } from '@avenirs-esr/avenirs-dsav/test-utils'

export const AssociatedActivityCardStub = defineComponent({
  name: 'AssociatedActivityCard',
  props: {
    ...AvInteractivePropsStub,
    declaredActivity: {
      type: Object as PropType<AssociatedActivityCardProps['declaredActivity']>,
      required: true
    },
  },
  template: '<div data-testid="associated-declared-activity-card"></div>'
})
