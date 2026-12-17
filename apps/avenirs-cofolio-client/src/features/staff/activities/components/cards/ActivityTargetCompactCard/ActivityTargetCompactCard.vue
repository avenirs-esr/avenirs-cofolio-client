<script setup lang="ts">
import type { ActivityTargetType } from '@/features/staff/activities/types/activity-targets.types'
import { Card } from '@avenirs-esr/shared'
import { useActivityTargetTypeLabel } from '@/features/staff/activities/composables/use-activity-target-type-label/use-activity-target-type-label'

export interface ActivityTargetCompactCardProps {
  title: string
  type: ActivityTargetType
  paddingRight?: 'sm' | 'xl'
}

const {
  title,
  type,
  paddingRight = 'sm',
} = defineProps<ActivityTargetCompactCardProps>()

const { getActivityTargetTypeLabel } = useActivityTargetTypeLabel()

const typeLabel = computed(() => getActivityTargetTypeLabel(type))
</script>

<template>
  <Card
    class="av-py-xs av-pl-sm"
    :class="`av-pr-${paddingRight}`"
    background-color="var(--other-background-base)"
    radius="var(--radius-md)"
    data-testid="activity-target-compact-card"
  >
    <div class="av-col av-gap-xxs">
      <span
        class="caption-light av-text-text1"
        data-testid="activity-target-compact-card-type"
      >{{ typeLabel }}</span>
      <span
        class="b2-bold av-text-text1 av-wrap-anywhere"
        :title="title"
        data-testid="activity-target-compact-card-title"
      >{{ title }}</span>
    </div>
  </Card>
</template>
