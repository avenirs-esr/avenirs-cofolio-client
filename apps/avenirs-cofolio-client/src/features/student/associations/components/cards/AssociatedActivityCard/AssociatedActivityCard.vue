<script setup lang="ts">
import type { AvInteractiveProps } from '@avenirs-esr/avenirs-dsav'
import type { DeclaredActivityViewDTO, SubDeclaredActivityViewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import ActivityThematicBadge from '@/common/activities/badges/ActivityThematicBadge/ActivityThematicBadge.vue'
import DeclaredActivityStatusBadge from '@/common/activities/badges/DeclaredActivityStatusBadge/DeclaredActivityStatusBadge.vue'
import { ROUTES } from '@/common/constants'
import AssociationCard from '@/features/student/associations/components/cards/AssociationCard/AssociationCard.vue'

export interface AssociatedActivityCardProps extends AvInteractiveProps {
  /** The associated activity, or the main activity of the associated sub-activity. */
  declaredActivity: DeclaredActivityViewDTO
  /** The associated sub-activity, when the association concerns a sub-activity. */
  subDeclaredActivity?: SubDeclaredActivityViewDTO
}

const { declaredActivity, subDeclaredActivity, disabled } = defineProps<AssociatedActivityCardProps>()

const { t } = useI18n()

const to = computed(() => ({
  name: ROUTES.STUDENT.ACTIVITY.name,
  params: {
    id: declaredActivity.id,
    thematic: declaredActivity.thematic,
  },
  ...(subDeclaredActivity
    ? { query: { section: subDeclaredActivity.activityId } }
    : {}),
}))
</script>

<template>
  <AssociationCard
    :title="subDeclaredActivity?.title ?? declaredActivity.title"
    :context-type="EAssociationContextType.DECLARED_ACTIVITY"
    :to
    :is-child="!!subDeclaredActivity"
    :disabled="disabled"
    :disabled-tooltip
    data-testid="associated-declared-activity-card"
  >
    <template
      v-if="!subDeclaredActivity"
      #body
    >
      <ActivityThematicBadge
        data-testid="activity-association-card-thematic-badge"
        :thematic="declaredActivity.thematic"
      />
      <DeclaredActivityStatusBadge :status="declaredActivity.status" />
    </template>
    <template #footer>
      <div
        v-if="subDeclaredActivity"
        class="av-row av-ellipsis-container av-px-xs"
      >
        <span
          class="caption-light av-text-text2 av-ellipsis"
          data-testid="activity-association-card-main-activity"
        >
          {{ t('student.associations.contextTypes.DECLARED_ACTIVITY.childDescription', { parentTitle: declaredActivity.title }) }}
        </span>
      </div>
      <div
        v-else
        class="av-hidden av-unhidden--md av-px-xs"
      >
        <span
          data-testid="activity-association-card-summary"
          class="av-text-text2 caption-light av-max-lines"
        >
          {{ declaredActivity.summary }}
        </span>
      </div>
    </template>
  </AssociationCard>
</template>
