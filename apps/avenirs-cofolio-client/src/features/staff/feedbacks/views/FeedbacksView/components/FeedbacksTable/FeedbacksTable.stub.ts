import type { EFeedbackStatus } from '@avenirs-esr/shared/api/avenir-esr'
import type { PropType } from 'vue'
import type { UsePaginatedStaffFeedbacksParams } from '@/features/staff/feedbacks/composables/use-paginated-staff-feedbacks/use-paginated-staff-feedbacks'

export const FeedbacksTableStub = defineComponent({
  name: 'FeedbacksTable',
  template: '<div data-testid="feedbacks-table-stub"><slot name="actions" /></div>',
  props: {
    emptyStateMessage: String,
    selectedStatus: {
      type: String as PropType<'ALL' | EFeedbackStatus>,
      required: false,
    },
    usePaginatedStaffFeedbacksParams: {
      type: Object as PropType<UsePaginatedStaffFeedbacksParams>,
      required: true,
    },
    areAllFeedbacksSubmitted: {
      type: Boolean,
      default: false,
    },
    withActivity: {
      type: Boolean,
      default: true,
    },
  },
  emits: ['updateFeedbacksCount'],
})
