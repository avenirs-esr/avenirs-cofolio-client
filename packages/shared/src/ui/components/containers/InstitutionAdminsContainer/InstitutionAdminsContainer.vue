<script lang="ts" setup>
import type { InstitutionAdministratorsTableRow, InstitutionAdministratorsTableVisibleColumns, PendingInstitutionAdministratorUser } from '#shared/ui/components/containers/InstitutionAdminsContainer/InstitutionAdminsContainer.types'
import type { AvBadgeProps, AvTableColumn } from '@avenirs-esr/avenirs-dsav'
import { useGetInstitutionAdministrators } from '#shared/api/avenir-esr/index'
import { ICONS } from '#shared/constants/icons'
import UserInfo from '#shared/ui/components/base/UserInfo/UserInfo.vue'
import Card from '#shared/ui/components/cards/Card/Card.vue'
import IconTitleCardContainer from '#shared/ui/components/cards/IconTitleCardContainer/IconTitleCardContainer.vue'
import { PendingAdminStatus } from '#shared/ui/components/containers/InstitutionAdminsContainer/InstitutionAdminsContainer.types'
import QuerySuspense from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.vue'
import InstitutionAddAdminSelect from '#shared/ui/components/interactions/selects/InstitutionAddAdminSelect/InstitutionAddAdminSelect.vue'
import { AvBadge, AvButton, AvTable, MDI_ICONS, MS_ICONS, useAvBreakpoints } from '@avenirs-esr/avenirs-dsav'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

export interface InstitutionAdminsContainerProps {
  id: string
  editMode?: boolean
}

const { id, editMode = false } = defineProps<InstitutionAdminsContainerProps>()

const { t } = useI18n()
const { isMobile } = useAvBreakpoints()

const { data: apiCurrentAdmins, isLoading, error } = useGetInstitutionAdministrators(computed(() => id))

const pendingAdmins = defineModel<PendingInstitutionAdministratorUser[]>('pendingAdmins', { default: () => [] })

const currentAdminsIds = computed(() => apiCurrentAdmins.value?.map(admin => admin.externalUserId) ?? [])

const previewAdmins = computed(() => apiCurrentAdmins.value ?? [])
const editModeAdmins = computed<PendingInstitutionAdministratorUser[]>(() => [
  ...pendingAdmins.value,
  ...previewAdmins.value.map(admin => ({ ...admin, status: PendingAdminStatus.NONE }))
])

const i18nKey = 'global.components.containers.InstitutionAdminsContainer'

const previewRows = computed<InstitutionAdministratorsTableRow[]>(() => previewAdmins.value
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
const previewColumns = computed<AvTableColumn<InstitutionAdministratorsTableRow>[]>(() => {
  return (['user'] as const).map(key => ({
    key,
    label: t(`${i18nKey}.table.columns.${key}`)
  }))
})

const editModeRows = computed<InstitutionAdministratorsTableRow[]>(() => editModeAdmins.value
  .map(admin => ({
    id: admin.externalUserId,
    user: {
      id: admin.externalUserId,
      firstName: admin.firstName,
      lastName: admin.lastName,
      email: admin.email
    },
    status: admin.status,
    actions: showStatusBadge(admin.status)
  }))
)
const WIDTH_MAP: Record<keyof InstitutionAdministratorsTableVisibleColumns, string | undefined> = {
  user: '65%',
  status: '25%',
  actions: '10%'
}
const editModeColumns = computed<AvTableColumn<InstitutionAdministratorsTableRow>[]>(() => {
  return (['user', 'status', 'actions'] as const).map(key => ({
    key,
    label: t(`${i18nKey}.table.columns.${key}`),
    width: WIDTH_MAP[key]
  }))
})

const rows = computed(() => editMode ? editModeRows.value : previewRows.value)
const columns = computed(() => editMode ? editModeColumns.value : previewColumns.value)

function showStatusBadge (status?: PendingAdminStatus): status is PendingAdminStatus {
  return !!status && status !== PendingAdminStatus.NONE
}

function getAvBadgeProps (status: PendingAdminStatus): AvBadgeProps | undefined {
  switch (status) {
    case PendingAdminStatus.ADD:
      return {
        label: t(`${i18nKey}.pendingStatusBadge.${status}`),
        backgroundColor: 'var(--light-background-info)',
        color: 'var(--light-foreground-info)',
        icon: MDI_ICONS.PLUS_CIRCLE_OUTLINE
      }
    default:
      return undefined
  }
}

function handleCancel (row: InstitutionAdministratorsTableRow) {
  if (row.status === PendingAdminStatus.ADD) {
    pendingAdmins.value = pendingAdmins.value.filter(admin => admin.externalUserId !== row.id)
  }
}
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
      :is-empty="rows.length === 0"
      class="av-col av-gap-md"
    >
      <InstitutionAddAdminSelect
        v-if="editMode"
        v-model="pendingAdmins"
        :institution-id="id"
        :current-admins-ids="currentAdminsIds"
      />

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
          <div class="av-col av-gap-sm">
            <UserInfo :user="row.user" />
            <AvBadge
              v-if="showStatusBadge(row.status)"
              v-bind="getAvBadgeProps(row.status)!"
            />
            <div
              v-if="row.actions"
              class="av-row av-justify-end"
            >
              <AvButton
                :label="t('global.buttons.cancel')"
                :icon="MS_ICONS.CLOSE_ROUNDED"
                icon-only
                variant="OUTLINED"
                @click="handleCancel(row)"
              />
            </div>
          </div>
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
        <template #cell(status)="{ row }">
          <AvBadge
            v-if="showStatusBadge(row.status)"
            v-bind="getAvBadgeProps(row.status)!"
          />
        </template>
        <template #cell(actions)="{ row }">
          <AvButton
            v-if="row.actions"
            :label="t('global.buttons.cancel')"
            :icon="MS_ICONS.CLOSE_ROUNDED"
            icon-only
            variant="OUTLINED"
            @click="handleCancel(row)"
          />
        </template>
      </AvTable>
    </QuerySuspense>
  </IconTitleCardContainer>
</template>
