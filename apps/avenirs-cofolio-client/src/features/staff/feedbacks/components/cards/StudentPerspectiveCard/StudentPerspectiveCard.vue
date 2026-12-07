<script setup lang="ts">
import { AvIconText } from '@avenirs-esr/avenirs-dsav'
import { Card, ICONS } from '@avenirs-esr/shared'
import DOMPurify from 'dompurify'
import { useI18n } from 'vue-i18n'

export interface StudentPerspectiveCardProps {
  perspective?: string
}

const { perspective } = defineProps<StudentPerspectiveCardProps>()

const { t } = useI18n()

const sanitizedContent = computed(() =>
  DOMPurify.sanitize(perspective ?? '')
)
</script>

<template>
  <Card
    background-color="var(--card2)"
    title-background="var(--card2)"
    border-color="var(--other-border-skill-card)"
    collapsible
    :collapsed="false"
    data-testid="student-perspective-card"
  >
    <template #title>
      <div class="av-flex-fill">
        <AvIconText
          wrap-anywhere
          typography-class="n4"
          :icon="ICONS.ACTIVITY_PERSPECTIVE"
          icon-color="var(--dark-background-primary1)"
          :text="t('staff.feedbacks.cards.StudentPerspectiveCard.title')"
          text-color="var(--text1)"
          gap="var(--spacing-sm)"
          data-testid="student-perspective-card-title"
        />
      </div>
    </template>

    <div
      data-user-content
      data-testid="student-perspective-card-content"
      v-html="sanitizedContent"
    />
  </Card>
</template>
