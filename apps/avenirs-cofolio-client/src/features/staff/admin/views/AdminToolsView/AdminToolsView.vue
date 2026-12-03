<script setup lang="ts">
import type { AvInteractiveProps } from '@avenirs-esr/avenirs-dsav'
import { ManageToolsDropdown, PageTitle, ToolTabs } from '@avenirs-esr/shared'
import { useStaffScopeInstitutions } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/common/constants'

const { t } = useI18n()
const { data } = useStaffScopeInstitutions()

const options = computed(() => [...(data.value?.primary ?? []), ...(data.value?.secondary ?? [])])

const viewKey = 'staff.admin.views.AdminToolsView'

const addInteractiveProps = computed<AvInteractiveProps>(() => ({
  disabled: options.value.length === 0,
  disabledTooltip: t(`${viewKey}.addDisabledTooltip`)
}))
</script>

<template>
  <PageTitle
    :title="t(`${viewKey}.title`)"
    :information-tooltip="t('staff.admin.tools.manageNationalDisabledTooltip')"
  >
    <template #actions>
      <ManageToolsDropdown :add-interactive-props="addInteractiveProps" />
    </template>
  </PageTitle>

  <ToolTabs
    :local-base-route-name="ROUTES.STAFF.ADMIN.TOOL.LOCAL.name"
    :national-base-route-name="ROUTES.STAFF.ADMIN.TOOL.NATIONAL.name"
    :regional-base-route-name="ROUTES.STAFF.ADMIN.TOOL.REGIONAL.name"
  />
</template>
