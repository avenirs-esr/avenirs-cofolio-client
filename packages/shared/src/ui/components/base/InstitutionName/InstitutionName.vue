<script lang="ts" setup>
import { AvTooltip, useTextTruncation } from '@avenirs-esr/avenirs-dsav'
import { computed, ref } from 'vue'

export interface InstitutionNameProps {
  id: string
  name: string
  baseRouteName?: string
}

const { id, name, baseRouteName = undefined } = defineProps<InstitutionNameProps>()

const nameRef = ref<HTMLElement | null>(null)
const { isTruncated } = useTextTruncation(nameRef)

const to = computed(() => ({
  name: baseRouteName,
  params: { id }
}))

const routerProps = computed(() => baseRouteName ? { to: to.value } : {})
</script>

<template>
  <div
    class="institution-name av-col av-gap-xs"
    data-testid="group-name"
    :data-institution-id="id"
  >
    <AvTooltip
      :disabled="!isTruncated"
      :content="name"
    >
      <component
        :is="baseRouteName ? 'RouterLink' : 'div'"
        v-bind="routerProps"
        class="name"
        :class="{ 'name--hoverable': baseRouteName }"
        data-testid="institution-name-content"
        :data-institution-id="id"
      >
        <span
          ref="nameRef"
          class="av-max-lines b1-bold av-text-text1"
        >
          {{ name }}
        </span>
      </component>
    </AvTooltip>
  </div>
</template>

<style lang="scss" scoped>
.institution-name {
  --max-lines: 2;

  .name--hoverable:hover > * {
    color: var(--light-foreground-primary2);
    text-decoration: underline;
  }
}
</style>
