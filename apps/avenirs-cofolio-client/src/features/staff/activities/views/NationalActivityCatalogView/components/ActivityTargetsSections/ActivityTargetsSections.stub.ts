import type { PropType } from 'vue'
import type { ActivityTargetsSectionsProps } from '@/features/staff/activities/views/NationalActivityCatalogView/components/ActivityTargetsSections/ActivityTargetsSections.vue'

export const ActivityTargetsSectionsStub = defineComponent({
  name: 'ActivityTargetsSections',
  props: {
    activity: {
      type: Object as PropType<ActivityTargetsSectionsProps['activity']>,
      required: true,
    },
  },
  template: '<div data-testid="activity-targets-sections-stub"></div>',
})
