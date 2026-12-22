<script setup lang="ts">
import type { PageTitleProps } from '#shared/ui/components/navigation/PageTitle/PageTitle.vue'
import type { Slot } from 'vue'
import PageTitle from '#shared/ui/components/navigation/PageTitle/PageTitle.vue'
import { AvTooltip, useTextTruncation } from '@avenirs-esr/avenirs-dsav'
import { ref } from 'vue'
import { useI18n } from 'vue-i18n'

defineProps<PageTitleProps>()

defineSlots<{
  badges?: Slot
  actions?: Slot
}>()

const { t } = useI18n()

const titleRef = ref<HTMLElement | null>(null)

const { isTruncated } = useTextTruncation(titleRef)
</script>

<template>
  <PageTitle v-bind="$props">
    <template #title>
      <h1 class="av-text-title av-row av-gap-sm av-align-baseline">
        {{ t('global.components.navigation.UpdatePageTitle.update') }}
        <AvTooltip
          :disabled="!isTruncated"
          :content="title"
          force-focusable
        >
          <span
            ref="titleRef"
            class="n4 av-max-lines"
          >{{ title }}</span>
        </AvTooltip>
      </h1>
    </template>
    <template
      v-if="$slots.badges"
      #badges
    >
      <slot name="badges" />
    </template>
    <template #actions>
      <slot name="actions" />
    </template>
  </PageTitle>
</template>

<style lang="scss" scoped>
.n4 {
  --max-lines: 1;
  color: var(--dark-background-neutral)
}
</style>
