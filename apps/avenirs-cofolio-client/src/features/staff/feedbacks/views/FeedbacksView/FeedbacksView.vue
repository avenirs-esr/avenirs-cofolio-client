<script setup lang="ts">
import type { ActivityFeedbacksPreviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { PageTitle } from '@avenirs-esr/shared'
import { useGetStaffFeedbacks } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { useQueryParam } from '@/common/composables'
import { useFeedbackStatusPicker } from '@/features/staff/feedbacks/components/interaction/pickers/FeedbackStatusPicker/composables/use-feedback-status-picker/use-feedback-status-picker'
import FeedbackStatusPicker from '@/features/staff/feedbacks/components/interaction/pickers/FeedbackStatusPicker/FeedbackStatusPicker.vue'
import { useStaffFeedbacksStore } from '@/features/staff/feedbacks/stores/feedbacks.store'
import FeedbackActivityConsignCard from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/FeedbackActivityConsignCard/FeedbackActivityConsignCard.vue'
import FeedbacksDashboardCards from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/FeedbacksDashboardCards/FeedbacksDashboardCards.vue'
import FeedbacksFiltersCard from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/FeedbacksFiltersCard/FeedbacksFiltersCard.vue'
import FeedbacksTable from '@/features/staff/feedbacks/views/FeedbacksView/components/FeedbacksTable/FeedbacksTable.vue'

export interface FeedbacksViewProps {
  activityId?: string
}

const { activityId } = defineProps<FeedbacksViewProps>()

const { t } = useI18n()
const { setQueryParamValue } = useQueryParam()

const staffFeedbacksStore = useStaffFeedbacksStore()

const selectedActivity = ref<ActivityFeedbacksPreviewDTO | undefined>()
const selectedActivityId = computed(() => selectedActivity.value?.id)

const {
  newFeedbacks,
  unprocessedFeedbacks,
  sentFeedbacks,
  totalFeedbacks,
  selectedStatus,
  onStatusSelected
} = useFeedbackStatusPicker({
  activityId: selectedActivityId,
  onReset: () => { staffFeedbacksStore.feedbacksCurrentPage = 0 },
})

const usePaginatedStaffFeedbacksParams = computed(() => ({
  currentPageRef: toRef(staffFeedbacksStore, 'feedbacksCurrentPage'),
  pageSizeRef: toRef(staffFeedbacksStore, 'feedbacksPageSizeSelected'),
  selectedActivityIdRef: selectedActivityId,
  selectedStatusRef: selectedStatus,
  fetchFn: useGetStaffFeedbacks,
}))

const areAllFeedbacksSubmitted = computed(() => sentFeedbacks.value === totalFeedbacks.value)
const resolvedTotalFeedbacks = computed(() => areAllFeedbacksSubmitted.value ? 0 : totalFeedbacks.value)

function handleSelectedActivity (activity?: ActivityFeedbacksPreviewDTO) {
  selectedActivity.value = activity
  setQueryParamValue('activityId', activity?.id)
}
</script>

<template>
  <PageTitle :title="t('staff.feedbacks.views.FeedbacksView.title')" />

  <div class="av-col av-gap-xl">
    <FeedbacksFiltersCard
      :default-activity-id="activityId"
      @selected-activity-change="handleSelectedActivity"
    />

    <FeedbacksDashboardCards
      :title="selectedActivity?.title"
      :total-feedbacks="totalFeedbacks"
      :new-feedbacks="newFeedbacks"
      :unprocessed-feedbacks="unprocessedFeedbacks"
      :sent-feedbacks="sentFeedbacks"
    />

    <FeedbackActivityConsignCard :description="selectedActivity?.description" />

    <FeedbackStatusPicker
      :total-feedbacks="resolvedTotalFeedbacks"
      :new-feedbacks="newFeedbacks"
      :unprocessed-feedbacks="unprocessedFeedbacks"
      :sent-feedbacks="sentFeedbacks"
      @select="onStatusSelected"
    />

    <FeedbacksTable
      :selected-status="selectedStatus"
      :use-paginated-staff-feedbacks-params="usePaginatedStaffFeedbacksParams"
      :sent-feedbacks="sentFeedbacks"
      :are-all-feedbacks-submitted="areAllFeedbacksSubmitted"
    />
  </div>
</template>
