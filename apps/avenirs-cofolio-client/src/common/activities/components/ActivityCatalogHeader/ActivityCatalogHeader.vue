<script lang="ts" setup>
import type { EActivityThematic, EDeclaredActivityStatus, FileDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { AvIconText } from '@avenirs-esr/avenirs-dsav'
import { ICONS } from '@avenirs-esr/shared'
import ActivityThematicBadge from '@/common/activities/badges/ActivityThematicBadge/ActivityThematicBadge.vue'
import DeclaredActivityStatusBadge from '@/common/activities/badges/DeclaredActivityStatusBadge/DeclaredActivityStatusBadge.vue'
import ActivityBanner from '@/common/activities/components/base/ActivityBanner/ActivityBanner.vue'

export interface ActivityCatalogHeaderProps {
  title: string
  thematic: EActivityThematic
  banner?: FileDTO
  declaredActivityStatus?: EDeclaredActivityStatus
}

const {
  title,
  thematic,
  banner,
  declaredActivityStatus,
} = defineProps<ActivityCatalogHeaderProps>()
</script>

<template>
  <div class="av-col av-gap-lg">
    <ActivityBanner :banner />

    <div class="av-col av-gap-md">
      <AvIconText
        :icon="ICONS.ACTIVITY"
        icon-color="var(--icon)"
        :text="title"
        text-color="var(--dark-background-primary1)"
        typography-class="n2"
        gap="var(--spacing-md)"
        inline
        wrap-anywhere
        data-testid="activity-title"
      />
      <div class="av-row av-wrap av-gap-xs av-pl-5xl">
        <ActivityThematicBadge
          :thematic="thematic"
          data-testid="activity-thematic-badge"
        />
        <DeclaredActivityStatusBadge
          v-if="declaredActivityStatus"
          :status="declaredActivityStatus"
        />
      </div>
    </div>
  </div>
</template>
