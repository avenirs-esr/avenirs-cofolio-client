<script setup lang="ts">
import type { CompactCardSelectorProps } from '@avenirs-esr/shared'
import type { AssociationsDTO, DeclaredActivityViewDTO, DeclaredExperienceViewDTO, DeclaredProgramViewDTO, SkillProgressDTO, TraceOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { AvBadge, MDI_ICONS } from '@avenirs-esr/avenirs-dsav'
import { BG_COLORS, CompactCardSelector, ICON_COLORS, TEXT_COLORS } from '@avenirs-esr/shared'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import DeclaredActivityStatusBadge from '@/common/activities/badges/DeclaredActivityStatusBadge/DeclaredActivityStatusBadge.vue'
import { isDeletableDeclaredActivityAssociation } from '@/common/activities/rules/activities.rules'
import { ASSOCIATION_TYPE_CHILD_ICONS, ASSOCIATION_TYPE_ICONS } from '@/common/associations/constants/association-type.constants'
import DeclaredExperienceTypeBadge
  from '@/features/student/personalCareer/components/badges/DeclaredExperienceTypeBadge/DeclaredExperienceTypeBadge.vue'
import DeclaredProgramStatusBadge
  from '@/features/student/personalCareer/components/badges/DeclaredProgramStatusBadge/DeclaredProgramStatusBadge.vue'
import { getTraceComplementaryInfo } from '@/features/student/traces/utils/trace.utils'

export interface AssociationsSelectorProps {
  associatedContextType: EAssociationContextType
  associations: AssociationsDTO
  readonly?: boolean
}

defineOptions({
  inheritAttrs: false
})

const { associatedContextType, associations, readonly = false } = defineProps<AssociationsSelectorProps>()

const selectedAssociationIds = defineModel<string[]>({ default: () => [] })

const { t } = useI18n()

const selectableElements = computed<CompactCardSelectorProps['elements']>(() => {
  switch (associatedContextType) {
    case EAssociationContextType.TRACE:
      return associations.traceAssociations.map(({ associationId, trace }) => ({
        id: associationId,
        title: trace.title,
        baseElement: trace,
        showSlot: !!getTraceComplementaryInfo(trace)
      }))
    case EAssociationContextType.DECLARED_ACTIVITY:
      return associations.declaredActivityAssociations.flatMap((association) => {
        const disabled = !isDeletableDeclaredActivityAssociation(association)
        const subActivityElements = association.subAssociations.map(({ associationId, subDeclaredActivity }) => ({
          id: associationId,
          title: subDeclaredActivity.title,
          icon: ASSOCIATION_TYPE_CHILD_ICONS[EAssociationContextType.DECLARED_ACTIVITY],
          baseElement: subDeclaredActivity,
          showSlot: false,
          disabled,
        }))

        if (!association.associationId) {
          return subActivityElements
        }

        return [
          {
            id: association.associationId,
            title: association.declaredActivity.title,
            baseElement: association.declaredActivity,
            showSlot: true,
            disabled,
          },
          ...subActivityElements,
        ]
      })
    case EAssociationContextType.DECLARED_SKILL:
      return associations.skillProgressAssociations.map(({ associationId, skillProgress }) => ({
        id: associationId,
        title: skillProgress.title,
        baseElement: skillProgress,
        showSlot: true
      }))
    case EAssociationContextType.DECLARED_EXPERIENCE:
      return associations.declaredExperienceAssociations.map(({ associationId, declaredExperience }) => ({
        id: associationId,
        title: declaredExperience.title,
        baseElement: declaredExperience,
        showSlot: !!declaredExperience.experienceType,
      }))
    case EAssociationContextType.DECLARED_PROGRAM:
      return associations.declaredProgramAssociations.map(({ associationId, declaredProgram }) => ({
        id: associationId,
        title: declaredProgram.title,
        baseElement: declaredProgram,
        showSlot: !!declaredProgram.status
      }))
    default:
      return []
  }
})
</script>

<template>
  <CompactCardSelector
    v-model="selectedAssociationIds"
    :elements="selectableElements"
    :icon="ASSOCIATION_TYPE_ICONS[associatedContextType]"
    :icon-color="ICON_COLORS[associatedContextType]"
    icon-border-color="var(--stroke)"
    :color="TEXT_COLORS[associatedContextType]"
    :background-color="BG_COLORS[associatedContextType]"
    :readonly="readonly"
    data-testid="associations-selector"
  >
    <template #default="{ element }">
      <span
        v-if="associatedContextType === EAssociationContextType.TRACE"
        class="caption-light"
        data-testid="associations-selector-trace-info"
      >{{ getTraceComplementaryInfo(element as TraceOverviewDTO) }}</span>
      <DeclaredActivityStatusBadge
        v-else-if="associatedContextType === EAssociationContextType.DECLARED_ACTIVITY"
        :status="(element as DeclaredActivityViewDTO).status"
      />
      <AvBadge
        v-else-if="associatedContextType === EAssociationContextType.DECLARED_SKILL"
        :label="t(`student.declaredSkills.declaredSkillTypes.${(element as SkillProgressDTO).type}`)"
        color="var(--text1)"
        border-color="var(--other-border-skill-card)"
        background-color="var(--surface-background)"
        :icon="MDI_ICONS.BOOKMARK_CHECK"
        small
        ellipsis
      />
      <DeclaredExperienceTypeBadge
        v-else-if="associatedContextType === EAssociationContextType.DECLARED_EXPERIENCE"
        :experience-type="(element as DeclaredExperienceViewDTO).experienceType!"
      />
      <DeclaredProgramStatusBadge
        v-else-if="associatedContextType === EAssociationContextType.DECLARED_PROGRAM"
        :status="(element as DeclaredProgramViewDTO).status"
      />
    </template>
  </CompactCardSelector>
</template>
