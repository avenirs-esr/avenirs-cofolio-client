<script setup lang="ts">
import { MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { QuerySuspense, useApiErrors } from '@avenirs-esr/shared'
import { EFeedbackStatus, useGetStaffFeedbacks } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import HomeWidget from '@/common/components/cards/HomeWidget/HomeWidget.vue'
import { ROUTES } from '@/common/constants'
import FeedbackLongIconCard from '@/features/staff/global/views/StaffHomeView/components/FeedbackLongIconCard/FeedbackLongIconCard.vue'

const { t } = useI18n()
const { getErrorMessage } = useApiErrors()

const params = computed(() => ({
  page: 0,
  pageSize: 3,
}))

const {
  data,
  error,
  isLoading,
  isFetching
} = useGetStaffFeedbacks(params)
const feedbacks = computed(() => data.value?.data || [])

const areAllFeedbacksSubmitted = computed(() => feedbacks.value.every(feedback => feedback.status === EFeedbackStatus.SUBMITTED))
</script>

<template>
  <HomeWidget
    id="feedbacks-widget"
    :title="t('staff.global.views.StaffHomeView.widgets.FeedbacksWidget.title')"
    :title-icon="MDI_ICONS.ATTACH_FILE"
    :see-all-label="t('staff.global.views.StaffHomeView.widgets.FeedbacksWidget.seeAll')"
    type="main"
    :to="ROUTES.STAFF.STUDENT_TRACKING.FEEDBACKS"
    data-testid="feedbacks-widget"
  >
    <QuerySuspense
      :is-loading="isLoading || isFetching"
      :is-empty="feedbacks.length === 0 || areAllFeedbacksSubmitted"
      :error="error"
      :error-title="t('staff.global.views.StaffHomeView.widgets.FeedbacksWidget.error')"
      :error-description="getErrorMessage(error)"
      :empty-state-message="t('staff.global.views.StaffHomeView.widgets.FeedbacksWidget.emptyState')"
    >
      <div class="av-col av-gap-md">
        <FeedbackLongIconCard
          v-for="feedback in feedbacks"
          :key="feedback.id"
          :feedback="feedback"
        />
      </div>
    </QuerySuspense>
  </HomeWidget>
</template>
