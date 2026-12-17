<script setup lang="ts">
import type { ActivityContentDTO, GroupDTO, InstitutionDTO } from '@avenirs-esr/shared/api/avenir-esr'
import { AvBadge } from '@avenirs-esr/avenirs-dsav'
import { ICONS, IconTitleCardContainer } from '@avenirs-esr/shared'
import { useI18n } from 'vue-i18n'
import ActivityTargetCompactCard from '@/features/staff/activities/components/cards/ActivityTargetCompactCard/ActivityTargetCompactCard.vue'

export interface ActivityTargetsSectionsProps {
  activity: Pick<ActivityContentDTO, 'national' | 'targetInstitutions' | 'targetGroups'>
}

interface TargetsCard {
  id: 'scope' | 'target-groups'
  title: string
  icon: string
  targets: Array<InstitutionDTO | GroupDTO>
}

const { activity } = defineProps<ActivityTargetsSectionsProps>()

const { t } = useI18n()

const cards = computed(() => {
  const allCards: TargetsCard[] = [
    {
      id: 'scope',
      title: t('staff.activities.views.NationalActivityCatalogView.ActivityTargetsSections.scope.title'),
      icon: ICONS.TARGETS,
      targets: activity.targetInstitutions.resolved,
    },
    {
      id: 'target-groups',
      title: t('staff.activities.views.NationalActivityCatalogView.ActivityTargetsSections.targetGroups.title'),
      icon: ICONS.GROUPS,
      targets: activity.targetGroups.resolved,
    },
  ]

  return allCards.filter(card => activity.national || card.targets.length > 0)
})
</script>

<template>
  <IconTitleCardContainer
    v-for="card in cards"
    :key="card.id"
    :title="card.title"
    :title-icon="card.icon"
    background-color="var(--other-background-base)"
    data-testid="activity-targets-sections"
    :data-section-id="card.id"
  >
    <AvBadge
      v-if="activity.national"
      :label="t('staff.activities.views.NationalActivityCatalogView.ActivityTargetsSections.badges.national')"
      color="var(--light-foreground-neutral)"
      background-color="var(--light-background-neutral)"
      data-testid="activity-targets-sections-national-badge"
    />
    <div
      v-else
      class="av-row av-gap-sm av-align-start av-wrap"
    >
      <ActivityTargetCompactCard
        v-for="target in card.targets"
        :key="target.id"
        :title="target.name"
        :type="target.type"
        data-testid="activity-targets-sections-target"
      />
    </div>
  </IconTitleCardContainer>
</template>
