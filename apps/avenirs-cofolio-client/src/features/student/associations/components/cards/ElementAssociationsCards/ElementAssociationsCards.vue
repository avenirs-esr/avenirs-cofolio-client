<script setup lang="ts">
import type { BaseApiException } from '@avenirs-esr/shared'
import type { AssociationsDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { Slot } from 'vue'
import type { ElementAssociationsCardsConfig } from '@/features/student/associations/components/cards/ElementAssociationsCards/ElementAssociationsCards.types'
import type { AssociationLimitState } from '@/features/student/associations/composables/use-association-limit/use-association-limit'
import { QuerySuspense } from '@avenirs-esr/shared'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import { ASSOCIATION_TYPE_ICONS } from '@/common/associations/constants/association-type.constants'
import AssociatedActivityCard from '@/features/student/associations/components/cards/AssociatedActivityCard/AssociatedActivityCard.vue'
import AssociatedDeclaredExperienceCard from '@/features/student/associations/components/cards/AssociatedDeclaredExperienceCard/AssociatedDeclaredExperienceCard.vue'
import AssociatedDeclaredProgramCard from '@/features/student/associations/components/cards/AssociatedDeclaredProgramCard/AssociatedDeclaredProgramCard.vue'
import AssociatedSkillCard from '@/features/student/associations/components/cards/AssociatedSkillCard/AssociatedSkillCard.vue'
import AssociatedTraceCard from '@/features/student/associations/components/cards/AssociatedTraceCard/AssociatedTraceCard.vue'
import AssociationsCard from '@/features/student/associations/components/cards/AssociationsCard/AssociationsCard.vue'
import { useAssociationLimits } from '@/features/student/associations/composables/use-association-limit/use-association-limit'
import { EMPTY_ASSOCIATIONS } from '@/features/student/associations/constants/associations.constants'
import {
  countAssociations,
  getAssociableContextTypes,
  getContextTypeSlug,
  isAssociationLimited
} from '@/features/student/associations/utils/associations.utils'

export interface ElementAssociationsCardsProps {
  contextType: EAssociationContextType
  elementId: string
  associations: AssociationsDTO | undefined
  error?: BaseApiException | null
  isLoading?: boolean
  isChild?: boolean
}

const {
  contextType,
  elementId,
  associations: _associations,
  error,
  isLoading = false,
  isChild = false,
} = defineProps<ElementAssociationsCardsProps>()

defineSlots<{
  /** Displayed above the associated elements. */
  header?: Slot<{ getLimit: (associatedContextType: EAssociationContextType) => AssociationLimitState }>
}>()

const translationContextType = computed(() => isChild ? `${contextType}.child` : contextType)

const { t } = useI18n()
const { getLimit } = useAssociationLimits({
  contextType,
  elementId: () => elementId
})

const associableContextTypes = computed(() => getAssociableContextTypes(contextType))
const associations = computed(() => _associations ?? EMPTY_ASSOCIATIONS)
const slug = computed(() => getContextTypeSlug(contextType))

const countAll = computed(() => countAssociations(_associations, associableContextTypes.value, true))

function getCount (associableContextType: EAssociationContextType) {
  return countAssociations(_associations, [associableContextType], true)
}

function getTitle (associatedContextType: EAssociationContextType) {
  const limit = getLimit(associatedContextType).max
  const count = getCount(associatedContextType)
  return isAssociationLimited(limit)
    ? t(`student.associations.contextTypes.${associatedContextType}.associatedTitleLimited`, { count, limit })
    : t(`student.associations.contextTypes.${associatedContextType}.associatedTitle`, { count })
}

const ASSOCIATED_CARD_CONFIG: Record<EAssociationContextType, ElementAssociationsCardsConfig> = {
  [EAssociationContextType.TRACE]: {
    component: AssociatedTraceCard,
    getCards: ({ traceAssociations }) => traceAssociations.map(association => ({
      key: association.associationId,
      props: { associatedTrace: association },
    })),
  },
  [EAssociationContextType.DECLARED_ACTIVITY]: {
    component: AssociatedActivityCard,
    getCards: ({ declaredActivityAssociations }) => declaredActivityAssociations.flatMap(({ associationId, declaredActivity, subAssociations }) => [
      ...(associationId ? [{ key: associationId, props: { declaredActivity } }] : []),
      ...subAssociations.map(subAssociation => ({
        key: subAssociation.associationId,
        props: { declaredActivity, subDeclaredActivity: subAssociation.subDeclaredActivity },
      })),
    ]),
  },
  [EAssociationContextType.DECLARED_SKILL]: {
    component: AssociatedSkillCard,
    getCards: ({ skillProgressAssociations }) => skillProgressAssociations.map(association => ({
      key: association.associationId,
      props: { declaredSkill: association.skillProgress },
    })),
  },
  [EAssociationContextType.DECLARED_EXPERIENCE]: {
    component: AssociatedDeclaredExperienceCard,
    getCards: ({ declaredExperienceAssociations }) => declaredExperienceAssociations.map(association => ({
      key: association.associationId,
      props: { declaredExperience: association.declaredExperience },
    })),
  },
  [EAssociationContextType.DECLARED_PROGRAM]: {
    component: AssociatedDeclaredProgramCard,
    getCards: ({ declaredProgramAssociations }) => declaredProgramAssociations.map(association => ({
      key: association.associationId,
      props: { declaredProgram: association.declaredProgram },
    })),
  },
}
</script>

<template>
  <div
    class="av-col av-gap-xl av-pt-xl"
    :data-testid="`${slug}-associations`"
  >
    <slot
      name="header"
      :get-limit="getLimit"
    />
    <QuerySuspense
      :error="error"
      :error-title="t(`student.associations.contextTypes.${translationContextType}.fetchAssociationsError`)"
      :empty-state-message="t(`student.associations.contextTypes.${translationContextType}.emptyAssociations`)"
      :is-empty="countAll === 0"
      :is-loading="isLoading"
    >
      <div class="av-col av-gap-md">
        <template
          v-for="associatedContextType in associableContextTypes"
          :key="associatedContextType"
        >
          <AssociationsCard
            v-if="getCount(associatedContextType) > 0"
            :title="getTitle(associatedContextType)"
            :icon="ASSOCIATION_TYPE_ICONS[associatedContextType]"
            :data-testid="`associated-${getContextTypeSlug(associatedContextType, true)}-card`"
          >
            <template v-if="ASSOCIATED_CARD_CONFIG[associatedContextType]">
              <component
                :is="ASSOCIATED_CARD_CONFIG[associatedContextType].component"
                v-for="card in ASSOCIATED_CARD_CONFIG[associatedContextType].getCards(associations)"
                :key="card.key"
                v-bind="card.props"
              />
            </template>
          </AssociationsCard>
        </template>
      </div>
    </QuerySuspense>
  </div>
</template>
