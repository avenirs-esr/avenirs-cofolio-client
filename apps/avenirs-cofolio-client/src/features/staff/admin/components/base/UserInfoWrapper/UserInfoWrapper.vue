<script lang="ts" setup>
import type { UserInfoType } from '@avenirs-esr/shared'
import { UserInfo } from '@avenirs-esr/shared'
import { useIdentifyRoute } from '@/common/composables/use-identify-route/use-identitfy-route'
import { ROUTES } from '@/common/constants'

export interface UserInfoProps {
  user: UserInfoType
  withNav?: boolean
}

const { user, withNav = false } = defineProps<UserInfoProps>()

const route = useRoute()
const { isStaffAdminGroupsRoute } = useIdentifyRoute()

const to = computed(() => {
  const groupId = route.params.id as string

  return isStaffAdminGroupsRoute.value
    ? {
        name: ROUTES.STAFF.ADMIN.GROUP.USER.name,
        params: { userId: user.id, groupId }
      }
    : {
        name: ROUTES.STAFF.ADMIN.USER.name,
        params: { id: user.id }
      }
})

const routerProps = computed(() => withNav ? { to: to.value } : {})
</script>

<template>
  <component
    :is="withNav ? 'RouterLink' : 'div'"
    v-bind="routerProps"
    data-testid="user-info-wrapper"
    :data-user-id="user.id"
  >
    <UserInfo
      :user="user"
      :hoverable="withNav"
    />
  </component>
</template>
