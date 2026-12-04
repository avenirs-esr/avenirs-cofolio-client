<script lang="ts" setup>
import type { AvSelectModelValue, AvSelectOption, AvSelectSelectedOption } from '@avenirs-esr/avenirs-dsav'
import type { StudentFeedbackItemListDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { AvButton, AvSelect, getAvSelectSelectedOption, MDI_ICONS, useAvBreakpoints } from '@avenirs-esr/avenirs-dsav'
import { useI18n } from 'vue-i18n'
import { useNavigation } from '@/common/composables'
import { useIdentifyRoute } from '@/common/composables/use-identify-route/use-identitfy-route'
import { ROUTES } from '@/common/constants'

export interface ActivityFeedbackStudentSelectProps {
  feedbacks: StudentFeedbackItemListDTO[]
  selectedStudentId?: string
}

interface StudentSelectOption extends AvSelectOption {
  feedbackId: string
}

const { feedbacks, selectedStudentId } = defineProps<ActivityFeedbackStudentSelectProps>()

const { t } = useI18n()
const { isMobile } = useAvBreakpoints()
const { isStaffStudentTrackingRoute } = useIdentifyRoute()
const { navigateToStaffStudentTrackingActivityFeedbackDetails, navigateToStaffActivityFeedbackDetails } = useNavigation()

const targetRouteName = computed(() => isStaffStudentTrackingRoute.value
  ? ROUTES.STAFF.STUDENT_TRACKING.ACTIVITY_FEEDBACK.name
  : ROUTES.STAFF.ACTIVITY_FEEDBACK.name)

const options = computed<StudentSelectOption[]>(() =>
  feedbacks
    .filter((feedback): feedback is StudentFeedbackItemListDTO & { feedbackId: string } =>
      Boolean(feedback.feedbackId),
    )
    .map(({ feedbackId, student, status }) => ({
      value: student.id,
      feedbackId,
      label: `${student.firstName} ${student.lastName} • ${t(`staff.feedbacks.badges.feedbackStatus.${status}`)}`,
    })),
)

const selectedOption = computed<AvSelectSelectedOption | null>(() =>
  options.value.find(option => option.value === selectedStudentId) ?? null,
)

const selectedIndex = computed(() =>
  options.value.findIndex(option => option.value === selectedStudentId),
)

const selectedFeedback = computed(() =>
  feedbacks.find(feedback => feedback.student.id === selectedStudentId),
)

const selectedStudentDetails = computed(() => {
  const student = selectedFeedback.value?.student
  const programNames = student?.programs?.map(program => program.name).join(', ')
  return [programNames, student?.email].filter(Boolean).join(' • ')
})

const prevOption = computed(() => {
  if (selectedIndex.value <= 0) {
    return null
  }
  return options.value[selectedIndex.value - 1]
})

const nextOption = computed(() => {
  if (selectedIndex.value === -1 || selectedIndex.value === options.value.length - 1) {
    return null
  }
  return options.value[selectedIndex.value + 1]
})

function navigateToFeedback (feedbackId: string) {
  return isStaffStudentTrackingRoute.value
    ? navigateToStaffStudentTrackingActivityFeedbackDetails({ feedbackId })
    : navigateToStaffActivityFeedbackDetails({ feedbackId })
}

function onSelectedItemChange (selected: AvSelectModelValue) {
  const selectedValue = getAvSelectSelectedOption(selected)

  if (!selectedValue) {
    return
  }

  const option = options.value.find(option => option.value === selectedValue.value)

  if (option) {
    navigateToFeedback(option.feedbackId)
  }
}
</script>

<template>
  <div class="av-row av-justify-between av-align-center">
    <AvButton
      :label="t('global.buttons.previous')"
      :icon="MDI_ICONS.ARROW_LEFT_THIN"
      :disabled="!prevOption"
      :disabled-tooltip="t('staff.feedbacks.views.ActivityFeedbackDetailsView.ActivityFeedbackStudentSelect.previousDisabledTooltip')"
      :icon-only="isMobile"
      variant="OUTLINED"
      data-testid="previous-student-button"
      :to="prevOption ? { name: targetRouteName, params: { feedbackId: prevOption.feedbackId } } : undefined"
    />
    <div class="activity-feedback-student-select av-col av-align-center av-flex-fill av-gap-xs">
      <div class="activity-feedback-student-select__control av-text-center">
        <AvSelect
          :model-value="selectedOption"
          :options="options"
          :label="t('staff.feedbacks.views.ActivityFeedbackDetailsView.ActivityFeedbackStudentSelect.placeholder')"
          :placeholder="t('staff.feedbacks.views.ActivityFeedbackDetailsView.ActivityFeedbackStudentSelect.placeholder')"
          data-testid="student-feedback-select"
          :label-visible="false"
          :width="isMobile ? '100%' : 'var(--dimension-8xl)'"
          required
          @update:model-value="onSelectedItemChange"
        />
      </div>

      <span
        v-if="selectedStudentDetails"
        class="activity-feedback-student-select__details av-text-text2 av-text-center caption-regular"
      >{{ selectedStudentDetails }}</span>
    </div>
    <AvButton
      :label="t('global.buttons.next')"
      :icon="MDI_ICONS.ARROW_RIGHT_THIN"
      variant="OUTLINED"
      :disabled="!nextOption"
      :disabled-tooltip="t('staff.feedbacks.views.ActivityFeedbackDetailsView.ActivityFeedbackStudentSelect.nextDisabledTooltip')"
      :icon-only="isMobile"
      data-testid="next-student-button"
      :to="nextOption ? { name: targetRouteName, params: { feedbackId: nextOption.feedbackId } } : undefined"
    />
  </div>
</template>
