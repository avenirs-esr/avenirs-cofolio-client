<script setup lang="ts">
import type { BaseApiException } from '@avenirs-esr/shared'
import type { AssociationsDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { Slot } from 'vue'
import type { ElementAssociationCard, ElementAssociationsCardsConfig } from '@/features/student/associations/components/cards/ElementAssociationsCards/ElementAssociationsCards.types'
import type { AssociationLimitState } from '@/features/student/associations/composables/use-association-limit/use-association-limit'
import type { AllAssociationsType } from '@/features/student/associations/types/associations.types'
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
  flattenAssociations,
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

function defineAssociatedCards<TAssociation extends AllAssociationsType> (config: ElementAssociationsCardsConfig<TAssociation>): ElementAssociationCard[] {
  return flattenAssociations(config.getAssociations(associations.value)).map(entry => ({
    key: entry.associationId,
    component: config.component,
    props: config.getCardProps(entry),
  }))
}

const ASSOCIATED_CARDS: Record<EAssociationContextType, ElementAssociationCard[]> = {
  [EAssociationContextType.TRACE]: defineAssociatedCards({
    component: AssociatedTraceCard,
    getAssociations: associations => associations.traceAssociations,
    getCardProps: ({ association }) => ({ associatedTrace: association }),
  }),
  [EAssociationContextType.DECLARED_ACTIVITY]: defineAssociatedCards({
    component: AssociatedActivityCard,
    getAssociations: associations => associations.declaredActivityAssociations,
    getCardProps: ({ association, subAssociation }) => ({
      declaredActivity: subAssociation
        ? { ...subAssociation.subDeclaredActivity, mainDeclaredActivity: association.declaredActivity }
        : association.declaredActivity,
    }),
  }),
  [EAssociationContextType.DECLARED_SKILL]: defineAssociatedCards({
    component: AssociatedSkillCard,
    getAssociations: associations => associations.skillProgressAssociations,
    getCardProps: ({ association }) => ({ declaredSkill: association.skillProgress }),
  }),
  [EAssociationContextType.DECLARED_EXPERIENCE]: defineAssociatedCards({
    component: AssociatedDeclaredExperienceCard,
    getAssociations: associations => associations.declaredExperienceAssociations,
    getCardProps: ({ association }) => ({ declaredExperience: association.declaredExperience }),
  }),
  [EAssociationContextType.DECLARED_PROGRAM]: defineAssociatedCards({
    component: AssociatedDeclaredProgramCard,
    getAssociations: associations => associations.declaredProgramAssociations,
    getCardProps: ({ association }) => ({ declaredProgram: association.declaredProgram }),
  }),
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
            <template v-if="ASSOCIATED_CARDS[associatedContextType]">
              <component
                :is="card.component"
                v-for="card in ASSOCIATED_CARDS[associatedContextType]"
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
