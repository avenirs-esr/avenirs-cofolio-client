<script lang="ts" setup>
import type { IconOptions } from '@avenirs-esr/shared'
import type { EActivityThematic } from '@avenirs-esr/shared/api/avenir-esr'
import type { Association } from '@/features/student/associations/types/associations.types'
import { AvBadge, AvTooltip, ICONS_DATA_URL, useTextTruncation } from '@avenirs-esr/avenirs-dsav'
import { BG_COLORS, FloatingIconCard, ICON_COLORS, TEXT_COLORS } from '@avenirs-esr/shared'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import ActivityThematicBadge from '@/common/activities/badges/ActivityThematicBadge/ActivityThematicBadge.vue'
import { ASSOCIATION_TYPE_CHILD_ICONS, ASSOCIATION_TYPE_ICONS } from '@/common/associations/constants/association-type.constants'

export interface AssociationCompactCardProps {
  association: Association
}

const { association } = defineProps<AssociationCompactCardProps>()

const { t } = useI18n()

const descriptionRef = ref<HTMLElement | null>(null)
const { isTruncated: isDescriptionTruncated } = useTextTruncation(descriptionRef)

const isChild = computed(() => association.childIndex !== undefined)
const contextType = computed(() => association.contextType)

const description = computed(() => isChild.value && contextType.value === EAssociationContextType.DECLARED_ACTIVITY
  ? t('student.associations.contextTypes.DECLARED_ACTIVITY.childDescription', { parentTitle: association.description })
  : association.description)

const color = computed(() => BG_COLORS[contextType.value])
const titleColor = computed(() => TEXT_COLORS[contextType.value])

const iconOptions = computed<IconOptions>(() => ({
  name: (isChild.value ? ASSOCIATION_TYPE_CHILD_ICONS[contextType.value] : undefined) ?? ASSOCIATION_TYPE_ICONS[contextType.value],
  color: ICON_COLORS[contextType.value],
  bottom: '-2.5rem',
  borderColor: 'var(--stroke)'
}))
</script>

<template>
  <FloatingIconCard
    :title="association.title"
    :title-color="titleColor"
    :color="color"
    :icon-options="iconOptions"
    border-color="var(--other-border-skill-card)"
    :header-rows="2"
    height="7.5rem"
    custom-title-height="4rem"
    title-typography-classes="caption-regular"
    :hoverable="false"
    data-testid="association-compact-card"
  >
    <template
      v-if="description"
      #body
    >
      <template v-if="association.category">
        <div
          v-if="contextType === EAssociationContextType.DECLARED_ACTIVITY"
          class="av-row"
        >
          <ActivityThematicBadge
            :thematic="(association.category as EActivityThematic)"
            small
          />
        </div>
        <AvBadge
          v-else-if="contextType === EAssociationContextType.DECLARED_SKILL"
          :label="description"
          color="var(--text1)"
          border-color="var(--other-border-skill-card)"
          background-color="var(--surface-background)"
          :icon="ICONS_DATA_URL.MDI_BOOKMARK_CHECK"
          small
          ellipsis
        />
      </template>
      <AvTooltip
        v-else
        :content="description"
        :disabled="!isDescriptionTruncated"
        :force-focusable="isDescriptionTruncated"
        full-width
      >
        <div class="av-row av-ellipsis-container av-mr-2xl">
          <span
            ref="descriptionRef"
            class="caption-light av-ellipsis"
            data-testid="association-compact-card-info"
          >{{ description }}</span>
        </div>
      </AvTooltip>
    </template>
  </FloatingIconCard>
</template>
