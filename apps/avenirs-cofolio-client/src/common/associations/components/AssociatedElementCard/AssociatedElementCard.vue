<script setup lang="ts">
import type { TraceDetailDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { DetailedAssociatedElement } from '@/common/associations/types/associations.types'
import { AvButton, CUIDA_ICONS, useAvBreakpoints } from '@avenirs-esr/avenirs-dsav'
import { Card } from '@avenirs-esr/shared'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import AssociatedElementTypeBadge from '@/common/associations/badges/AssociatedElementTypeBadge/AssociatedElementTypeBadge.vue'
import AssociatedTraceActions from '@/common/associations/components/AssociatedTraceActions/AssociatedTraceActions.vue'

export interface AssociatedElementCardProps {
  associatedElement: DetailedAssociatedElement
  showDetailsButton?: boolean
}

const { associatedElement, showDetailsButton = true } = defineProps<AssociatedElementCardProps>()

const emit = defineEmits<{
  (event: 'showDetails', element: DetailedAssociatedElement): void
}>()

const { t } = useI18n()
const { isMobile } = useAvBreakpoints()

const traceData = computed(() =>
  associatedElement.type === EAssociationContextType.TRACE
    ? (associatedElement.data as TraceDetailDTO)
    : null
)
const title = computed(() => associatedElement.data.title)

function handleShowDetails () {
  emit('showDetails', associatedElement)
}
</script>

<template>
  <Card
    collapsible
    :collapsed="true"
    data-testid="associated-element-card"
    :data-element-id="associatedElement.data.id"
  >
    <template #title="{ collapsed }">
      <div class="av-row av-align-center av-gap-sm av-flex-fill av-wrap ellipsis-container">
        <div class="badge-container">
          <AssociatedElementTypeBadge
            :associated-element-type="associatedElement.type"
          />
        </div>
        <span
          v-if="!isMobile"
          class="av-text-text1"
          :class="collapsed ? 'ellipsis' : ''"
        >
          {{ title }}
        </span>
      </div>
      <div class="av-row av-align-center av-gap-sm">
        <AvButton
          v-if="showDetailsButton"
          :icon="CUIDA_ICONS.VISIBILITY_ON_OUTLINE"
          :label="t('global.buttons.showDetails')"
          :aria-label="t('global.buttons.showDetails')"
          icon-only
          data-testid="associated-element-show-details"
          @click="handleShowDetails"
        />
        <AssociatedTraceActions
          v-if="traceData"
          :trace="traceData"
        />
      </div>
    </template>

    <span
      v-if="isMobile"
      class="av-text-text1 av-pb-sm av-separator-bottom av-wrap-anywhere"
    >
      {{ title }}
    </span>
    <slot />
  </Card>
</template>

<style scoped lang="scss">
.badge-container {
  width: var(--dimension-6xl);
  flex-shrink: 0;
}
</style>
