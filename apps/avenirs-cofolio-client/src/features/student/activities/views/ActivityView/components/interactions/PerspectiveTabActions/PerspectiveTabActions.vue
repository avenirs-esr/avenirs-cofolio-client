<script lang="ts" setup>
import type { BaseApiException } from '@avenirs-esr/shared'
import type { DeclaredActivityDetailsDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { useApiErrors, useTaskLoading } from '@avenirs-esr/shared'
import { EActivityStatus, EDeclaredActivityStatus, EFeedbackStatus, invalidateGetActivityPresentation, invalidateGetDeclaredActivityDetails, useAskForFeedback, useFinish, useSubmitForAssessment } from '@avenirs-esr/shared/api/avenir-esr'
import { useQueryClient } from '@tanstack/vue-query'
import { useI18n } from 'vue-i18n'
import { isAssessmentEnabled, isDeclaredActivitySubmittedForAssessment } from '@/common/activities/rules/activities.rules'
import { canCreateFeedbackRequest, computeRemainingFeedbacks } from '@/common/activities/rules/activity-feedbacks.rules'
import FinishDeclaredActivity
  from '@/features/student/activities/views/ActivityView/components/FinishDeclaredActivity/FinishDeclaredActivity.vue'
import RequestFeedback
  from '@/features/student/activities/views/ActivityView/components/interactions/RequestFeedback/RequestFeedback.vue'
import { useToasterStore } from '@/store'

export interface MyPerspectiveTabActionsProps {
  declaredActivityDetails: DeclaredActivityDetailsDTO
}

const { declaredActivityDetails } = defineProps<MyPerspectiveTabActionsProps>()

const { t } = useI18n()
const { getErrorMessage } = useApiErrors()
const { addErrorMessage, addSuccessMessage } = useToasterStore()
const queryClient = useQueryClient()
const { isLoading: isTaskLoading, withTaskLoading } = useTaskLoading()

const { mutate: mutateFinish, isPending: isFinishPending } = useFinish()
const { mutate: mutateSubmitForAssessment, isPending: isSubmitForAssessmentPending } = useSubmitForAssessment()
const { mutate: mutateAskForFeedback, isPending: isFeedbackPending } = useAskForFeedback()

const remainingFeedbacks = computed(() => computeRemainingFeedbacks(declaredActivityDetails))

const isDeclaredActivityInProgress = computed(() => declaredActivityDetails.status === EDeclaredActivityStatus.IN_PROGRESS)
const isDeclaredActivitySubmitted = computed(() => declaredActivityDetails.status === EDeclaredActivityStatus.SUBMITTED_FOR_FEEDBACK)
const isDeclaredActivityWaitingForFeedback = computed(() => declaredActivityDetails.activity.feedbackAllowedIterations !== 0)

const hasAssessment = computed(() => isAssessmentEnabled(declaredActivityDetails.activity))
const isSubmittedForAssessment = computed(() => isDeclaredActivitySubmittedForAssessment(declaredActivityDetails.status))

const lastFeedback = computed(() => declaredActivityDetails.feedbacks?.at(0))

const isRequestFeedbackDisabled = computed(() => !canCreateFeedbackRequest(declaredActivityDetails, remainingFeedbacks.value))

const requestFeedbackDisabledTooltip = computed(() => {
  if (remainingFeedbacks.value === 0) {
    return t('student.activities.views.ActivityView.RequestFeedback.requestFeedbackButton.maximumFeedbackRequestsReachedDisabledTooltip')
  }

  return undefined
})

const actionsHintInfo = computed(() => {
  if (declaredActivityDetails.status === EDeclaredActivityStatus.SUBSCRIBED) {
    return undefined
  }
  if (isSubmittedForAssessment.value) {
    return {
      text: t('student.activities.views.ActivityView.PerspectiveTabActions.assessmentPending'),
      type: 'assessment-pending',
    }
  }
  if (declaredActivityDetails.finishedAt) {
    return {
      text: t('student.activities.views.ActivityView.FinishDeclaredActivity.finishedAt', {
        date: new Date(declaredActivityDetails.finishedAt).toLocaleDateString('fr-FR'),
      }),
      type: 'finished',
    }
  }

  if (lastFeedback.value?.status === EFeedbackStatus.NEW && isDeclaredActivitySubmitted.value) {
    return {
      text: t('student.activities.views.ActivityView.PerspectiveTabActions.updatableFeedback', {
        date: lastFeedback.value ? new Date(lastFeedback.value.createdAt).toLocaleDateString('fr-FR') : '',
      }),
      type: 'updatable-feedback',
    }
  }

  if (isDeclaredActivitySubmitted.value) {
    return {
      text: t('student.activities.views.ActivityView.PerspectiveTabActions.feedbackPending'),
      type: 'feedback-pending',
    }
  }

  if (!isDeclaredActivityWaitingForFeedback.value) {
    return {
      text: t('student.activities.views.ActivityView.PerspectiveTabActions.noFeedback'),
      type: 'no-feedback',
    }
  }

  if (remainingFeedbacks.value === 0) {
    return {
      text: t('student.activities.views.ActivityView.PerspectiveTabActions.maximumFeedbackReached'),
      type: 'max-feedback-reached',
    }
  }
  return undefined
})

const isLoading = computed(() => isFeedbackPending.value || isFinishPending.value || isSubmitForAssessmentPending.value || isTaskLoading.value)

function finishDeclaredActivity () {
  const mutate = hasAssessment.value ? mutateSubmitForAssessment : mutateFinish
  mutate({ declaredActivityId: declaredActivityDetails.id }, {
    onError: (error: BaseApiException) => {
      addErrorMessage({
        title: t('student.activities.views.ActivityView.FinishDeclaredActivityConfirmModal.error'),
        description: getErrorMessage(error),
      })
    },
    onSuccess: async () => {
      await withTaskLoading(() => Promise.all([
        invalidateGetActivityPresentation(queryClient, EActivityStatus.PUBLISHED, declaredActivityDetails.id),
        invalidateGetDeclaredActivityDetails(queryClient, declaredActivityDetails.id),
      ]))
      addSuccessMessage({
        timeout: 2000,
        description: t('student.activities.views.ActivityView.FinishDeclaredActivityConfirmModal.success'),
      })
    },
  })
}

function requestFeedback () {
  mutateAskForFeedback({ declaredActivityId: declaredActivityDetails.id }, {
    onError: (error: BaseApiException) => {
      addErrorMessage({
        title: t('student.activities.views.ActivityView.PerspectiveTabActions.error'),
        description: getErrorMessage(error),
      })
    },
    onSuccess: async () => {
      await withTaskLoading(() => Promise.all([
        invalidateGetActivityPresentation(queryClient, EActivityStatus.PUBLISHED, declaredActivityDetails.id),
        invalidateGetDeclaredActivityDetails(queryClient, declaredActivityDetails.id),
      ]))
      addSuccessMessage({
        timeout: 2000,
        description: t('student.activities.views.ActivityView.PerspectiveTabActions.success'),
      })
    },
  })
}
</script>

<template>
  <div class="av-col av-gap-sm">
    <div
      class="av-row av-justify-end av-gap-md"
      data-testid="perspective-tab-actions"
    >
      <RequestFeedback
        v-if="(isDeclaredActivityInProgress || isDeclaredActivitySubmitted) && isDeclaredActivityWaitingForFeedback"
        :feedback-created-at="lastFeedback?.createdAt"
        :feedback-status="lastFeedback?.status "
        :disabled="isRequestFeedbackDisabled"
        :disabled-tooltip="requestFeedbackDisabledTooltip"
        :is-loading="isFeedbackPending || isFinishPending || isLoading"
        :remaining-feedbacks="remainingFeedbacks"
        @request-feedback="requestFeedback"
      />
      <FinishDeclaredActivity
        :status="declaredActivityDetails.status"
        :is-loading="isLoading"
        :assessment-enabled="hasAssessment"
        @finished="finishDeclaredActivity"
      />
    </div>
    <div class="av-row av-justify-end">
      <span
        v-if="actionsHintInfo"
        class="caption-regular av-text-text2 av-text-right"
        data-testid="actions-hint"
        :data-type="actionsHintInfo.type"
      >
        {{ actionsHintInfo.text }}
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
@use '@avenirs-esr/avenirs-dsav/mixins' as dsav;

@include dsav.min-width(md) {
  span[data-type="updatable-feedback"] {
    width: 40%;
  }
}
</style>
