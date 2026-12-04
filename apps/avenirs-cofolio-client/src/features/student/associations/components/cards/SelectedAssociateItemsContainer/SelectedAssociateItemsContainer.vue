<script lang="ts" setup>
import type { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import type { Association } from '@/features/student/associations/types/associations.types'
import { Card } from '@avenirs-esr/shared'
import { useI18n } from 'vue-i18n'
import DeleteOverlay from '@/common/components/overlay/DeleteOverlay/DeleteOverlay.vue'
import AssociationCompactCard from '@/features/student/associations/components/cards/AssociationCompactCard/AssociationCompactCard.vue'

export interface SelectedAssociateItemsContainerProps {
  items: Association[]
  isItemDisabled?: (item: Association) => boolean
  disabledTooltip?: string
}

const { isItemDisabled, disabledTooltip } = defineProps<SelectedAssociateItemsContainerProps>()

defineEmits<{
  (e: 'delete', itemId: string): void
}>()

defineSlots<{
  item: (props: { item: Association }) => unknown
}>()

const { t } = useI18n()
</script>

<template>
  <div class="av-h-full av-col av-gap-md">
    <span class="av-label b2-light">
      {{
        t('student.associations.cards.SelectedAssociateItemsContainer.label', { count: items.length })
      }}
    </span>

    <Card
      class="selected-associate-items-container"
      title-background="var(--card2)"
      background-color="var(--surface-background)"
      border-color="transparent"
    >
      <div class="selected-associate-items-container__list av-col av-w-full av-gap-sm">
        <DeleteOverlay
          v-for="item in items"
          :key="item.id"
          button-theme="PRIMARY"
          :disabled="isItemDisabled?.(item) ?? false"
          :disabled-tooltip="disabledTooltip"
          @delete="$emit('delete', item.id)"
        >
          <AssociationCompactCard
            :context-type="(item.contextType as EAssociationContextType)"
            :association="item"
            class="av-w-full"
          />
        </DeleteOverlay>
      </div>
    </Card>
  </div>
</template>

<style lang="scss" scoped>
.selected-associate-items-container {
  height: min(40dvh, 20rem);
  overflow-y: auto;
  padding: var(--spacing-xs) !important;
}

.selected-associate-items-container__list {
  overflow-y: auto;
}
</style>
