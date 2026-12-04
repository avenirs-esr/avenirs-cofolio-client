import type { AssociationsDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { Component } from 'vue'
import type { AllAssociationsType, AllCardsProps, AssociationEntry } from '@/features/student/associations/types/associations.types'

export interface ElementAssociationsCardsConfig<TAssociation extends AllAssociationsType> {
  component: Component
  getAssociations: (associations: AssociationsDTO) => TAssociation[]
  getCardProps: (entry: AssociationEntry<TAssociation>) => AllCardsProps
}

export interface ElementAssociationCard {
  key: string
  component: Component
  props: AllCardsProps
}

export type ElementAssociationsCardsMapper = (associations: AssociationsDTO) => ElementAssociationCard[]
