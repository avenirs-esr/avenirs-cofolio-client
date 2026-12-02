<script setup lang="ts">
import type { AvButtonProps } from '@avenirs-esr/avenirs-dsav'
import type { BaseApiException } from '@avenirs-esr/shared'
import type { Slot } from 'vue'
import { AvButton, MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { Card, QuerySuspense } from '@avenirs-esr/shared'

export interface ValorizedElementsCardContainerProps {
  title: string
  error?: BaseApiException | null
  isLoading?: boolean
  isEmpty?: boolean
  emptyStateMessage?: string
  seeAllLabel?: string
  seeAllTo?: AvButtonProps['to']
}

const {
  title,
  error = null,
  isLoading = false,
  isEmpty = false,
  emptyStateMessage,
  seeAllLabel,
  seeAllTo
} = defineProps<ValorizedElementsCardContainerProps>()

defineSlots<{
  default?: Slot
}>()
</script>

<template>
  <Card
    class="valorized-elements-card-container"
    collapsible
    border-color="var(--stroke)"
    background-color="var(--card)"
    title-background="var(--card)"
  >
    <template #title>
      <div class="av-col av-w-full">
        <div class="av-row av-align-center">
          <span class="s1-regular">
            {{ title }}
          </span>
        </div>
        <div class="av-row av-justify-end">
          <AvButton
            v-if="seeAllLabel && seeAllTo"
            :label="seeAllLabel"
            :icon="MDI_ICONS.ARROW_RIGHT_THIN"
            :to="seeAllTo"
            data-testid="see-all-button"
          />
        </div>
      </div>
    </template>
    <QuerySuspense
      :error="error"
      :is-loading="isLoading"
      :is-empty="isEmpty"
      :empty-state-message="emptyStateMessage"
    >
      <slot />
    </QuerySuspense>
  </Card>
</template>
