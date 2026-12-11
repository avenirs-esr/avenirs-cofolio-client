<script setup lang="ts">
import type {
  DeclaredActivityAssociationsDTO,
  SubActivityAssociationsDTO,
  SubActivityOverviewDTO
} from '@avenirs-esr/shared/api/avenir-esr'
import type { FeedbackAssociatedElement } from '@/features/staff/feedbacks/types/feedback.types'
import { AvAccordion, AvAccordionsGroup, AvIconText } from '@avenirs-esr/avenirs-dsav'
import { Card, ICONS } from '@avenirs-esr/shared'
import { EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import { useI18n } from 'vue-i18n'
import AssociatedElementCard from '@/features/staff/feedbacks/views/FeedbacksView/components/cards/AssociatedElementCard/AssociatedElementCard.vue'
import AssociatedElementDetailsDrawer
  from '@/features/staff/feedbacks/views/FeedbacksView/components/drawers/AssociatedElementDetailsDrawer/AssociatedElementDetailsDrawer.vue'

export interface AssociatedElementSummaryCardProps {
  activityTitle: string
  associations: DeclaredActivityAssociationsDTO
  subActivities: SubActivityOverviewDTO[]
}

interface AssociatedElementSection {
  key: string
  title: string
  icon: string
  elements: FeedbackAssociatedElement[]
}

type ElementAssociations = Pick<SubActivityAssociationsDTO, 'traces' | 'skillProgresses' | 'declaredExperiences'>

const { activityTitle, associations, subActivities } = defineProps<AssociatedElementSummaryCardProps>()
const { t } = useI18n()
const selectedElement = ref<FeedbackAssociatedElement>()

function toAssociatedElements (elementAssociations?: ElementAssociations): FeedbackAssociatedElement[] {
  if (!elementAssociations) {
    return []
  }

  return [
    ...elementAssociations.traces.map(trace => ({ type: EAssociationContextType.TRACE as const, data: trace })),
    ...elementAssociations.skillProgresses.map(skill => ({ type: EAssociationContextType.DECLARED_SKILL as const, data: skill })),
    ...elementAssociations.declaredExperiences.map(experience => ({ type: EAssociationContextType.DECLARED_EXPERIENCE as const, data: experience })),
  ]
}

const sections = computed<AssociatedElementSection[]>(() => {
  const activityElements = toAssociatedElements(associations)
  const activitySection: AssociatedElementSection = {
    key: 'activity',
    title: t('staff.feedbacks.cards.AssociatedElementSummaryCard.activityTitle', { title: activityTitle, count: activityElements.length }),
    icon: ICONS.ACTIVITY,
    elements: activityElements,
  }

  const subActivitySections = subActivities.map((subActivity, index) => {
    const subAssociations = associations.subAssociations.find(({ subActivityId }) => subActivityId === subActivity.id)
    const elements = toAssociatedElements(subAssociations)
    return {
      key: subActivity.id,
      title: t('staff.feedbacks.cards.AssociatedElementSummaryCard.subActivityTitle', {
        position: index + 1,
        title: subActivity.title,
        count: elements.length,
      }),
      icon: ICONS.SUB_ACTIVITY,
      elements,
    }
  })

  return [activitySection, ...subActivitySections]
})

const associationsCount = computed(() => sections.value.reduce((count, section) => count + section.elements.length, 0))

function handleShowDetails (element: FeedbackAssociatedElement) {
  selectedElement.value = element
}

function closeDetailsDrawer () {
  selectedElement.value = undefined
}
</script>

<template>
  <Card
    title-background="var(--card2)"
    border-color="var(--other-border-skill-card)"
    collapsible
    :collapsed="false"
    data-testid="feedback-associated-elements-card"
  >
    <template #title>
      <div class="av-flex-fill">
        <AvIconText
          wrap-anywhere
          typography-class="n4"
          :icon="ICONS.ASSOCIATIONS"
          icon-color="var(--dark-background-primary1)"
          :text="t('staff.feedbacks.cards.AssociatedElementSummaryCard.title', { count: associationsCount })"
          text-color="var(--text1)"
          gap="var(--spacing-sm)"
          data-testid="feedback-associated-elements-card-title"
        />
      </div>
    </template>

    <AvAccordionsGroup :active-accordion="0">
      <AvAccordion
        v-for="section in sections"
        :key="section.key"
        :title="section.title"
        :icon="section.icon"
        :data-testid="`feedback-associated-elements-accordion-${section.key}`"
      >
        <div
          v-if="section.elements.length > 0"
          class="av-col av-gap-sm"
        >
          <AssociatedElementCard
            v-for="element in section.elements"
            :key="element.data.id"
            :feedback-associated-element="element"
            @show-details="handleShowDetails"
          />
        </div>
        <p
          v-else
          class="b2-regular av-text-text1"
          data-testid="feedback-associated-elements-empty"
        >
          {{ t('staff.feedbacks.cards.AssociatedElementSummaryCard.emptyState') }}
        </p>
      </AvAccordion>
    </AvAccordionsGroup>
  </Card>

  <AssociatedElementDetailsDrawer
    v-if="selectedElement"
    :feedback-associated-element="selectedElement"
    @close="closeDetailsDrawer"
  />
</template>
