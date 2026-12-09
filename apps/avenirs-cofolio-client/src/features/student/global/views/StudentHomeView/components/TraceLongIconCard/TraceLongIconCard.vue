<script lang="ts" setup>
import type { TraceOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { ICONS } from '@avenirs-esr/shared'
import LongIconCard from '@/common/components/cards/LongIconCard/LongIconCard.vue'
import { ROUTES } from '@/common/constants'
import TraceAiProducedBadge from '@/features/student/traces/components/badges/TraceAiProducedBadge/TraceAiProducedBadge.vue'
import TraceAuthorTypeBadge from '@/features/student/traces/components/badges/TraceAuthorTypeBadge/TraceAuthorTypeBadge.vue'

export interface TraceLongIconCardProps {
  trace: TraceOverviewDTO
}

defineProps<TraceLongIconCardProps>()
</script>

<template>
  <LongIconCard
    :title="trace.title"
    :icon="{ name: ICONS.TRACES, color: 'var(--text1)' }"
    icon-background-color="var(--light-background-neutral)"
    :to="{ name: ROUTES.STUDENT.TRACE.name, params: { id: trace.id } }"
    data-testid="trace-long-icon-card"
  >
    <div class="av-row av-gap-sm av-wrap">
      <TraceAuthorTypeBadge :author-type="trace.authorType" />
      <TraceAiProducedBadge :ai-produced="!!trace.aiUseJustification" />
    </div>
  </LongIconCard>
</template>
