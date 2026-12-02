<script lang="ts" setup>
import type { UsePaginatedToolsParams } from '#shared/composables/use-paginated-tools/use-paginated-tools'
import { EToolType } from '#shared/api/avenir-esr/index'
import { usePaginatedTools } from '#shared/composables/use-paginated-tools/use-paginated-tools'
import { useToolsStore } from '#shared/stores/index'
import ToolCard from '#shared/ui/components/cards/ToolCard/ToolCard.vue'
import QuerySuspense from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.vue'
import Pagination from '#shared/ui/components/navigation/Pagination/Pagination.vue'
import { PageSizes } from '@avenirs-esr/avenirs-dsav'
import { computed, toRef, toRefs, watch } from 'vue'
import { useI18n } from 'vue-i18n'

export interface ToolsPaginatedListProps {
  baseRouteName?: string
  type: EToolType
}

const props = defineProps<ToolsPaginatedListProps>()

const emit = defineEmits<{
  count: [type: EToolType, value: number]
}>()

const { t } = useI18n()

const toolsStore = useToolsStore()

const { baseRouteName, type } = toRefs(props)

const currentPageRef = computed(() => {
  switch (type.value) {
    case EToolType.NATIONAL:
      return toRef(toolsStore, 'nationalToolsCurrentPage')
    case EToolType.REGIONAL:
      return toRef(toolsStore, 'regionalToolsCurrentPage')
    default:
      return toRef(toolsStore, 'localToolsCurrentPage')
  }
})

const isPreviewMode = computed(() => !baseRouteName.value)

const usePaginatedToolsParams = computed<UsePaginatedToolsParams>(() => ({
  currentPageRef: currentPageRef.value,
  typeRef: type,
  previewModeRef: isPreviewMode,
}))

const {
  tools,
  pageInfo,
  isFetching,
  error,
  onUpdateCurrentPage,
  onUpdatePageSize
} = usePaginatedTools(usePaginatedToolsParams.value)

watch(
  () => pageInfo.value?.totalElements,
  (newValue) => {
    emit('count', type.value, newValue ?? 0)
  },
  { immediate: true }
)
</script>

<template>
  <QuerySuspense
    :is-loading="isFetching"
    :error="error"
    :is-empty="tools.length === 0 || !pageInfo"
    :empty-state-message="t('global.components.interactions.lists.ToolsPaginatedList.emptyStateMessage')"
    preserve-content
  >
    <Pagination
      :page-info="pageInfo!"
      :page-size-selected="PageSizes.TWELVE"
      :on-update-current-page="onUpdateCurrentPage"
      :on-update-page-size="onUpdatePageSize"
      without-page-size-picker
    >
      <div class="tools-grid av-w-full av-gap-sm">
        <ToolCard
          v-for="tool in tools"
          :key="tool.id"
          :tool="tool"
          :base-route-name="baseRouteName"
        />
      </div>
    </Pagination>
  </QuerySuspense>
</template>

<style lang="scss" scoped>
.tools-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(0, 27rem));
  justify-content: center;
}
</style>
