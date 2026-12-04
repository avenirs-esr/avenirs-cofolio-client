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
  declaredActivity: DeclaredActivityViewDTO | (SubDeclaredActivityViewDTO & { mainDeclaredActivity: DeclaredActivityViewDTO })
}

const { declaredActivity, disabled } = defineProps<AssociatedActivityCardProps>()

const { t } = useI18n()

const isSubActivity = computed(() => 'mainDeclaredActivity' in declaredActivity)
const mainDeclaredActivity = computed(() => 'mainDeclaredActivity' in declaredActivity
  ? declaredActivity.mainDeclaredActivity
  : declaredActivity)

const to = computed(() => ({
  name: ROUTES.STUDENT.ACTIVITY.name,
  params: {
    id: mainDeclaredActivity.value.id,
    thematic: mainDeclaredActivity.value.thematic,
  },
  ...(isSubActivity.value
    ? { query: { section: declaredActivity.activityId } }
    : {}),
}))
</script>

<template>
  <AssociationCard
    :title="declaredActivity.title"
    :context-type="EAssociationContextType.DECLARED_ACTIVITY"
    :to
    :is-child="isSubActivity"
    :disabled="disabled"
    :disabled-tooltip
    data-testid="associated-declared-activity-card"
  >
    <template
      v-if="!isSubActivity"
      #body
    >
      <ActivityThematicBadge
        data-testid="activity-association-card-thematic-badge"
        :thematic="mainDeclaredActivity.thematic"
      />
      <DeclaredActivityStatusBadge :status="mainDeclaredActivity.status" />
    </template>
    <template #footer>
      <div
        v-if="isSubActivity"
        class="av-row av-ellipsis-container av-px-xs w-full"
      >
        <span
          class="caption-light av-text-text2 av-ellipsis"
          data-testid="activity-association-card-main-activity"
        >
          {{ t('student.associations.contextTypes.DECLARED_ACTIVITY.childDescription', { parentTitle: mainDeclaredActivity.title }) }}
        </span>
      </div>
      <div
        v-else
        class="av-hidden av-unhidden--md av-px-xs w-full"
      >
        <span
          data-testid="activity-association-card-summary"
          class="activity-summary av-text-text2 caption-light"
        >
          {{ mainDeclaredActivity.summary }}
        </span>
      </div>
    </template>
  </AssociationCard>
</template>

<style lang="scss" scoped>
.activity-summary {
  display: -webkit-box;
  -webkit-box-orient: vertical;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  overflow: hidden;
}
</style>
