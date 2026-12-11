<script lang="ts" setup>
import { AvButton, AvIconText, CUIDA_ICONS } from '@avenirs-esr/avenirs-dsav'
import { ICONS, PageTitle, QuerySuspense, useModal } from '@avenirs-esr/shared'
import {
  EUserCategory,
  useGetFeedbackDetails,
  useGetFeedbacksByActivity,
} from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import ActivityDetailsDrawer from '@/common/activities/components/ActivityDetailsDrawer/ActivityDetailsDrawer.vue'
import StudentPerspectiveCard from '@/features/staff/feedbacks/components/cards/StudentPerspectiveCard/StudentPerspectiveCard.vue'
import FeedbackManagementFloatingPanel
  from '@/features/staff/feedbacks/views/ActivityFeedbackDetailsView/components/overlays/FeedbackManagementFloatingPanel/FeedbackManagementFloatingPanel.vue'
import ActivityFeedbackStudentSelect
  from '@/features/staff/feedbacks/views/ActivityFeedbackDetailsView/components/selects/ActivityFeedbackStudentSelect/ActivityFeedbackStudentSelect.vue'
import AssociatedElementSummaryCard
  from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/AssociatedElementSummaryCard/AssociatedElementSummaryCard.vue'

export interface ActivityFeedbackDetailsViewProps {
  feedbackId?: string
}

defineProps<ActivityFeedbackDetailsViewProps>()

const { t } = useI18n()
const route = useRoute()

const selectedFeedbackId = computed(() => {
  const { feedbackId } = route.params
  return Array.isArray(feedbackId) ? (feedbackId[0] ?? '') : (feedbackId ?? '')
})

const { data: feedback, isLoading: isFeedbackDetailsLoading, error: feedbackDetailsError, } = useGetFeedbackDetails(
  EUserCategory.STAFF,
  selectedFeedbackId,
  {
    query: {
      enabled: computed(() => !!selectedFeedbackId.value),
    },
  },
)

const activityId = computed(() => feedback.value?.activity.id ?? '')

const { data: feedbacksByActivity, isLoading: isFeedbacksByActivityLoading, error: feedbacksByActivityError, } = useGetFeedbacksByActivity(
  activityId,
  {
    query: {
      enabled: computed(() => !!activityId.value),
    },
  },
)

const feedbacks = computed(() => Array.isArray(feedbacksByActivity.value) ? feedbacksByActivity.value : [])

const activityTitle = computed(() => feedback.value?.activity.title ?? '')
const studentPerspective = computed(() =>
  feedback.value?.reflexion ?? ''
)

const { modalOpened: showActivityDetailsDrawer, openModal: displayActivityDetailsDrawer, closeModal: hideActivityDetailsDrawer } = useModal()

const pageSubTitle = computed(() => `${t('global.activities.activity')} "${activityTitle.value}"`)

const trailingLinks = computed(() => [{ text: pageSubTitle.value }])
</script>

<template>
  <PageTitle
    :trailing-links="trailingLinks"
    :title="t('staff.feedbacks.views.ActivityFeedbackDetailsView.title')"
  />

  <div class="av-col av-gap-lg">
    <div class="av-col av-gap-sm av-py-sm page-sub-title">
      <QuerySuspense
        :is-loading="isFeedbackDetailsLoading"
        :error="feedbackDetailsError"
      >
        <div class="av-col av-row--md av-justify-between--md av-align-center--md av-gap-sm av-wrap">
          <AvIconText
            :icon="ICONS.ACTIVITY"
            icon-color="var(--icon)"
            :text="pageSubTitle"
            text-color="var(--dark-background-primary1)"
            typography-class="n5"
            inline
            gap="var(--spacing-xs)"
            data-testid="page-sub-title"
          />
          <AvButton
            :label="t('staff.feedbacks.views.ActivityFeedbackDetailsView.seeActivity')"
            :icon="CUIDA_ICONS.VISIBILITY_ON_OUTLINE"
            data-testid="see-activity"
            @click="displayActivityDetailsDrawer"
          />
        </div>
      </QuerySuspense>
      <QuerySuspense
        :is-loading="isFeedbacksByActivityLoading"
        :error="feedbacksByActivityError"
      >
        <ActivityFeedbackStudentSelect
          :feedbacks="feedbacks"
          :selected-student-id="feedback?.student.id"
        />
      </QuerySuspense>
    </div>

    <QuerySuspense
      :is-loading="isFeedbackDetailsLoading"
      :error="feedbackDetailsError"
    >
      <StudentPerspectiveCard
        v-if="feedback"
        :perspective="studentPerspective"
      />
    </QuerySuspense>

    <QuerySuspense
      :is-loading="isFeedbackDetailsLoading"
      :error="feedbackDetailsError"
    >
      <AssociatedElementSummaryCard
        v-if="feedback"
        :activity-title="activityTitle"
        :associations="feedback.associations"
        :sub-activities="feedback.activity.subActivities"
      />
    </QuerySuspense>
  </div>

  <FeedbackManagementFloatingPanel
    v-if="feedback"
    :feedback="feedback"
    :activity-title="activityTitle"
  />

  <ActivityDetailsDrawer
    v-if="feedback"
    :show="showActivityDetailsDrawer"
    :activity="feedback.activity"
    @close="hideActivityDetailsDrawer"
  />
</template>

<style scoped lang="scss">
.page-sub-title {
  border-top: 1px solid var(--stroke);
  border-bottom: 1px solid var(--stroke);
}
</style>
