<script lang="ts" setup>
import type { UserInfoType } from '@avenirs-esr/shared'
import type { EUserCategory, GroupOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { Card } from '@avenirs-esr/shared'
import { useI18n } from 'vue-i18n'
import UserCategoryBadge from '@/features/staff/admin/components/badges/UserCategoryBadge/UserCategoryBadge.vue'
import GroupName from '@/features/staff/admin/components/base/GroupName/GroupName.vue'
import UserInfoWrapper from '@/features/staff/admin/components/base/UserInfoWrapper/UserInfoWrapper.vue'

export interface UsersOverviewCardProps {
  user: UserInfoType
  formations?: GroupOverviewDTO[]
  groups?: GroupOverviewDTO[]
  categories?: EUserCategory[]
}

const { user, formations = [], groups = [], categories = [] } = defineProps<UsersOverviewCardProps>()

const { t } = useI18n()
</script>

<template>
  <Card
    background-color="var(--card)"
    title-background="var(--card)"
    radius="var(--radius-lg)"
    data-testid="users-overview-card"
    :data-user-id="user.id"
  >
    <div class="av-col av-gap-sm">
      <UserInfoWrapper
        :user="user"
        with-nav
      />

      <div
        v-if="formations.length"
        class="av-col av-gap-xs"
        data-testid="formations"
      >
        <span class="b2-regular">
          {{ t('global.colon', { before: t('staff.admin.usersTable.columns.formations') }) }}
        </span>
        <ul
          data-testid="formations-list"
          class="av-list-reset"
        >
          <li
            v-for="formation in formations"
            :key="formation.id"
          >
            <GroupName
              :group="formation"
              with-nav
            />
          </li>
        </ul>
      </div>

      <div
        v-if="groups.length"
        class="av-col av-gap-xs"
        data-testid="groups"
      >
        <span class="b2-regular">
          {{ t('global.colon', { before: t('staff.admin.usersTable.columns.groups') }) }}
        </span>
        <ul
          data-testid="groups-list"
          class="av-list-reset"
        >
          <li
            v-for="group in groups"
            :key="group.id"
          >
            <GroupName
              :group="group"
              with-nav
            />
          </li>
        </ul>
      </div>

      <div
        v-if="categories.length"
        class="av-row av-gap-xs av-wrap"
        data-testid="categories"
      >
        <UserCategoryBadge
          v-for="category in categories"
          :key="category"
          :category="category"
        />
      </div>
    </div>
  </Card>
</template>
