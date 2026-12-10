<script setup lang="ts">
import type { AvTagPickerOption } from '@avenirs-esr/avenirs-dsav'
import { AvTagPicker } from '@avenirs-esr/avenirs-dsav'
import { EFeedbackStatus } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'

export interface FeedbackStatusPickerProps {
  totalFeedbacks: number
  newFeedbacks: number
  unprocessedFeedbacks: number
  sentFeedbacks: number
}

const {
  totalFeedbacks,
  newFeedbacks,
  unprocessedFeedbacks,
  sentFeedbacks,
} = defineProps<FeedbackStatusPickerProps>()

const emit = defineEmits<{
  (event: 'select', selected: AvTagPickerOption): void
}>()

function handleSelectChange (selected: AvTagPickerOption): void {
  emit('select', selected)
}

const { t } = useI18n()

const filterOptions = computed<AvTagPickerOption[]>(() => [
  {
    label: t('staff.feedbacks.pickers.FeedbackStatusPicker.all', { count: totalFeedbacks }),
    value: 'ALL'
  },
  {
    label: t('staff.feedbacks.pickers.FeedbackStatusPicker.new', { count: newFeedbacks }),
    value: EFeedbackStatus.NEW
  },
  {
    label: t('staff.feedbacks.pickers.FeedbackStatusPicker.unprocessed', { count: unprocessedFeedbacks }),
    value: EFeedbackStatus.IN_PROCESS
  },
  {
    label: t('staff.feedbacks.pickers.FeedbackStatusPicker.sent', { count: sentFeedbacks }),
    value: EFeedbackStatus.SUBMITTED
  }
])
</script>

<template>
  <AvTagPicker
    data-testid="feedback-status-picker"
    class="av-w-full av-wrap"
    :options="filterOptions"
    flex-fill
    :handle-select-change="handleSelectChange"
  />
</template>
