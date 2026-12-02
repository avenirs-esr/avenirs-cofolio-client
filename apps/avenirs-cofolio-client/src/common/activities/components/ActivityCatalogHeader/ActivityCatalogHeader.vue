<script lang="ts" setup>
import type { EActivityThematic, EDeclaredActivityStatus, FileDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { AvIconText } from '@avenirs-esr/avenirs-dsav'
import { Card, ICONS, useStorageImage } from '@avenirs-esr/shared'
import ActivityThematicBadge from '@/common/activities/badges/ActivityThematicBadge/ActivityThematicBadge.vue'
import DeclaredActivityStatusBadge from '@/common/activities/badges/DeclaredActivityStatusBadge/DeclaredActivityStatusBadge.vue'
import { ACTIVITY_BANNER_RATIO } from '@/common/activities/config'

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

const { url: coverPictureUrl } = useStorageImage(
  () => banner?.fileName ? banner.id : undefined,
  'none',
)

const activityBannerRatio = `${ACTIVITY_BANNER_RATIO}`
</script>

<template>
  <div class="av-col av-gap-lg">
    <Card
      background-color="var(--card2)"
      border-color="transparent"
      class="activity-banner-container"
    >
      <div
        v-if="!coverPictureUrl"
        class="activity-gradient"
      />
      <img
        v-else
        :src="coverPictureUrl"
        :alt="banner?.fileName"
        class="activity-banner av-w-full av-h-full av-radius-2xl"
        data-testid="activity-banner"
      >
    </Card>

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

<style lang="scss" scoped>
.activity-banner,
.activity-gradient {
  width: 100%;
  height: auto;
  aspect-ratio: v-bind('activityBannerRatio');
  object-fit: cover;
}
</style>
