import type { DeclaredActivityAssociationsDTO, SubActivityOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { PropType } from 'vue'

export const AssociatedElementSummaryCardStub = defineComponent({
  name: 'AssociatedElementSummaryCard',
  template: '<div data-testid="associated-element-summary-card-stub"><slot /></div>',
  props: {
    activityTitle: {
      type: String,
      required: true,
    },
    associations: {
      type: Object as PropType<DeclaredActivityAssociationsDTO>,
      required: true,
    },
    subActivities: {
      type: Array as PropType<SubActivityOverviewDTO[]>,
      required: true,
    },
  },
})
