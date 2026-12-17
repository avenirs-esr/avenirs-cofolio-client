import type { PropType } from 'vue'
import type { ActivityTargetCompactCardProps } from '@/features/staff/activities/components/cards/ActivityTargetCompactCard/ActivityTargetCompactCard.vue'
import type { ActivityTargetType } from '@/features/staff/activities/types/activity-targets.types'

export const ActivityTargetCompactCardStub = defineComponent({
  name: 'ActivityTargetCompactCard',
  props: {
    title: {
      type: String,
      required: true,
    },
    type: {
      type: String as PropType<ActivityTargetType>,
      required: true,
    },
    paddingRight: {
      type: String as PropType<ActivityTargetCompactCardProps['paddingRight']>,
      default: 'sm',
    },
  },
  template: '<div data-testid="activity-target-compact-card-stub">{{ type }}{{ title }}</div>',
})
