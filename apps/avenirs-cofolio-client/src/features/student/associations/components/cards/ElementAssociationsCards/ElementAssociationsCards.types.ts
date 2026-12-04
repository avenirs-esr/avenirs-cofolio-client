import type { AssociationsDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { Component } from 'vue'
import type { AllCardsProps } from '@/features/student/associations/types/associations.types'

/**
 * The data needed to render the card of an associated element.
 */
export interface AssociatedCardData {
  key: string
  props: AllCardsProps
}

export interface ElementAssociationsCardsConfig {
  component: Component
  /** Returns the data of the cards to render, in the order of the associations. */
  getCards: (associations: AssociationsDTO) => AssociatedCardData[]
}
