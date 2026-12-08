<script lang="ts" setup>
import type { FileDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { useStorageImage } from '@avenirs-esr/shared'
import { useI18n } from 'vue-i18n'
import { ACTIVITY_BANNER_RATIO } from '@/common/activities/config'

export interface ActivityBannerProps {
  banner?: FileDTO
}
const { banner } = defineProps<ActivityBannerProps>()

const { t } = useI18n()
const { url: bannerUrl } = useStorageImage(
  () => banner?.fileName ? banner.id : undefined
)
</script>

<template>
  <div
    v-if="!bannerUrl"
    class="gradient av-bg-linear-gradient av-h-full av-radius-md"
    data-testid="activity-gradient"
  />
  <img
    v-else
    :src="bannerUrl"
    :alt="t(`global.activities.components.base.ActivityBanner.alt`)"
    class="banner av-w-full av-h-full av-radius-md"
    data-testid="activity-banner"
  >
</template>

<style lang="scss" scoped>
.banner,
.gradient {
  aspect-ratio: v-bind(ACTIVITY_BANNER_RATIO);
  object-fit: cover;
}
</style>
