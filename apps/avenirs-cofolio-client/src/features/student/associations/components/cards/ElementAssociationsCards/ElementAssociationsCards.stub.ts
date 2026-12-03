import type { AssociationsDTO, EAssociationContextType } from '@avenirs-esr/shared/api/avenir-esr'
import type { PropType } from 'vue'
import type { AssociationLimitState } from '@/features/student/associations/composables/use-association-limit/use-association-limit'
import { UNKNOWN_ASSOCIATION_LIMIT } from '@/features/student/associations/composables/use-association-limit/use-association-limit'

export function createElementAssociationsCardsStub (getLimit: (associatedContextType: EAssociationContextType) => AssociationLimitState) {
  return defineComponent({
    name: 'ElementAssociationsCards',
    props: {
      contextType: { type: String as PropType<EAssociationContextType>, required: true },
      elementId: { type: String, required: true },
      associations: { type: Object as PropType<AssociationsDTO>, default: undefined },
      error: { type: Object, default: null },
      isLoading: { type: Boolean, default: false },
      isChild: { type: Boolean, default: false },
    },
    setup: () => ({ getLimit }),
    template: `
    <div data-testid="element-associations-cards-stub">
       <slot name="header" :getLimit="getLimit" />
    </div>
  `
  })
}

export const ElementAssociationsCardsStub = createElementAssociationsCardsStub(() => UNKNOWN_ASSOCIATION_LIMIT)
