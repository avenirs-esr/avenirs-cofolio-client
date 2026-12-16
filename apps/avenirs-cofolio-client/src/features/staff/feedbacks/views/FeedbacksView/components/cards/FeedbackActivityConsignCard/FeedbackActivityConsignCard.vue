<script setup lang="ts">
import { ICONS, IconTitleCardContainer } from '@avenirs-esr/shared'
import DOMPurify from 'dompurify'
import { useI18n } from 'vue-i18n'

export interface FeedbackActivityConsignCardProps {
  description?: string
}

const { description } = defineProps<FeedbackActivityConsignCardProps>()

const { t } = useI18n()

const content = computed(() => description ? DOMPurify.sanitize(description) : '')
</script>

<template>
  <IconTitleCardContainer
    v-if="!!content"
    :title-icon="ICONS.ACTIVITY_CONSIGN"
    :title="t('staff.feedbacks.views.FeedbacksView.FeedbackActivityConsignCard.title')"
    collapsible
    :collapsed="true"
    data-testid="feedback-activity-consign-card"
  >
    <div
      data-user-content
      data-testid="activity-consign-card-content"
      v-html="content"
    />
  </IconTitleCardContainer>
</template>
