<script setup lang="ts">
import { ToolUpdateContainer, UpdateInProgressBadge, UpdatePageTitle } from '@avenirs-esr/shared'
import { useGetLocalTool } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { useNavigation } from '@/common/composables'
import { useIdentifyRoute } from '@/common/composables/use-identify-route/use-identitfy-route'
import { ROUTES } from '@/common/constants/route-names'

export interface AdminToolUpdateViewProps {
  id: string
}

const { id } = defineProps<AdminToolUpdateViewProps>()

const { t } = useI18n()
const { navigateToStaffAdminLocalTool, navigateToStaffAdminRegionalTool } = useNavigation()
const { isStaffAdminUpdateLocalToolRoute: isLocal } = useIdentifyRoute()

const toolId = computed(() => id)

const { data: tool, isFetching, error } = useGetLocalTool(toolId)

const trailingLinks = computed(() => [
  {
    text: tool.value?.name ?? '',
    to: {
      name: isLocal.value
        ? ROUTES.STAFF.ADMIN.TOOL.LOCAL.name
        : ROUTES.STAFF.ADMIN.TOOL.REGIONAL.name,
      params: { id: toolId.value }
    }
  },
  { text: t('global.buttons.update') }
])

function goBack () {
  isLocal.value
    ? navigateToStaffAdminLocalTool({ id: toolId.value })
    : navigateToStaffAdminRegionalTool({ id: toolId.value })
}
</script>

<template>
  <UpdatePageTitle
    :title="tool?.name ?? ''"
    :trailing-links="trailingLinks"
  >
    <template #actions>
      <UpdateInProgressBadge show />
    </template>
  </UpdatePageTitle>
  <ToolUpdateContainer
    :tool="tool"
    :error="error"
    :is-fetching="isFetching"
    @cancel="goBack"
    @updated="goBack"
  />
</template>
