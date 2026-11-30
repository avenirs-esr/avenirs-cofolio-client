<script setup lang="ts">
import { ToolUpdateContainer, UpdateInProgressBadge, UpdatePageTitle } from '@avenirs-esr/shared'
import { useGetNationalTool } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { ROUTES } from '@/constants'

export interface NationalToolUpdateViewProps {
  id: string
}

const { id } = defineProps<NationalToolUpdateViewProps>()

const { t } = useI18n()
const router = useRouter()

const toolId = computed(() => id)

const { data: tool, isFetching, error } = useGetNationalTool(toolId)

const trailingLinks = computed(() => [
  { text: tool.value?.name ?? '', to: { name: ROUTES.NATIONAL_TOOL.name, params: { id: toolId.value } } },
  { text: t('global.components.navigation.UpdatePageTitle.update') }
])

function goBack () {
  router.push({ name: ROUTES.NATIONAL_TOOL.name, params: { id: toolId.value } })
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
