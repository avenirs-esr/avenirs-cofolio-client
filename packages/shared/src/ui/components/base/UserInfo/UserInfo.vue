<script lang="ts" setup>
import type { UserInfoType } from '#shared/ui/components/base/UserInfo/UserInfo.type'
import { useStorageImage } from '#shared/composables/use-storage-image/use-storage-image'
import { SQUARE_PICTURE_RATIO } from '#shared/utils/image.config'
import { toFullName } from '#shared/utils/user/user'
import { AvIcon, MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'

export interface UserInfoProps {
  user: UserInfoType
  hoverable?: boolean
}

const { user, hoverable = false } = defineProps<UserInfoProps>()

const { t } = useI18n()
const { url: avatarUrl } = useStorageImage(() => user.profilePictureId)

const hasImageError = ref(false)

const fullName = computed(() => toFullName(user.firstName, user.lastName))
const nameClass = computed(() => ({
  'av-link': hoverable
}))

const profilePictureRatio = `${SQUARE_PICTURE_RATIO}`

const AVATAR_SIZE = 2
const avatarSizeRem = `${AVATAR_SIZE}rem`
</script>

<template>
  <div
    class="user-info av-row av-gap-sm av-align-center"

    data-testid="user-info"
    :data-user-id="user.id"
  >
    <div
      v-if="avatarUrl && !hasImageError"
      class="picture-container"
    >
      <img
        :src="avatarUrl"
        :alt="t('staff.admin.components.base.UserInfo.imgAlt')"
        class="picture av-w-full av-h-full"
        data-testid="profile-picture"
        @error="hasImageError = true"
      >
    </div>
    <AvIcon
      v-else
      :name="MDI_ICONS.ACCOUNT_CIRCLE_OUTLINE"
      color="var(--icon)"
      :size="AVATAR_SIZE"
      data-testid="default-account-icon"
    />

    <div class="av-col av-ellipsis-container">
      <span
        class="name b2-bold av-ellipsis"
        :class="nameClass"
        data-testid="name"
      >
        {{ fullName }}
      </span>
      <span
        class="b2-regular av-ellipsis"
        data-testid="email"
      >
        {{ user.email }}
      </span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.picture-container {
  width: v-bind('avatarSizeRem');
  height: v-bind('avatarSizeRem');
}

.picture {
  aspect-ratio: v-bind('profilePictureRatio');
  object-fit: cover;
}
</style>
