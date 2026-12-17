<script lang="ts" setup>
import type { InstitutionAdministratorsTableRow } from '#shared/ui/components/containers/InstitutionAdminsContainer/InstitutionAdminsContainer.types'
import type { AvTableColumn } from '@avenirs-esr/avenirs-dsav'
import { useGetInstitutionAdministrators } from '#shared/api/avenir-esr/index'
import { ICONS } from '#shared/constants/icons'
import UserInfo from '#shared/ui/components/base/UserInfo/UserInfo.vue'
import Card from '#shared/ui/components/cards/Card/Card.vue'
import IconTitleCardContainer from '#shared/ui/components/cards/IconTitleCardContainer/IconTitleCardContainer.vue'
import QuerySuspense from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.vue'
import { AvTable, useAvBreakpoints } from '@avenirs-esr/avenirs-dsav'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export interface InstitutionAdminsContainerProps {
  id: string
}

const { id } = defineProps<InstitutionAdminsContainerProps>()

const { t } = useI18n()
const { isMobile } = useAvBreakpoints()

const i18nKey = 'global.components.containers.InstitutionAdminsContainer'

const { data, isLoading, error } = useGetInstitutionAdministrators(computed(() => id))

const institutionAdmins = computed(() => data.value ?? [])

const rows = computed<InstitutionAdministratorsTableRow[]>(() => institutionAdmins.value
  .map(admin => ({
    id: admin.externalUserId,
    user: {
      id: admin.externalUserId,
      firstName: admin.firstName,
      lastName: admin.lastName,
      email: admin.email
    }
  }))
)

const columns = computed<AvTableColumn<InstitutionAdministratorsTableRow>[]>(() => {
  return (['user'] as const).map(key => ({
    key,
    label: t(`${i18nKey}.table.columns.${key}`)
  }))
})
</script>

<template>
  <IconTitleCardContainer
    :title="t(`${i18nKey}.title`)"
    :title-icon="ICONS.ADMIN"
    background-color="var(--other-background-base)"
  >
    <QuerySuspense
      :is-loading="isLoading"
      :error="error"
      :is-empty="institutionAdmins.length === 0"
    >
      <div
        v-if="isMobile"
        class="av-col av-gap-sm"
        data-testid="institution-admins-cards"
      >
        <Card
          v-for="row in rows"
          :key="row.id"
          radius="var(--radius-lg)"
        >
          <UserInfo :user="row.user" />
        </Card>
      </div>
      <AvTable
        v-else
        :rows="rows"
        :columns="columns"
        row-key="id"
        data-testid="institution-admins-table"
      >
        <template #cell(user)="{ row }">
          <UserInfo :user="row.user" />
        </template>
      </AvTable>
    </QuerySuspense>
  </IconTitleCardContainer>
</template>
