import type { TraceDetailDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { PropType } from 'vue'

export const AssociatedTraceActionsStub = defineComponent({
  name: 'AssociatedTraceActions',
  template: '<div data-testid="associated-trace-actions-stub"></div>',
  props: {
    trace: {
      type: Object as PropType<TraceDetailDTO>,
      required: true,
    },
  },
})
