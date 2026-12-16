import type { PropType } from 'vue'
import { defineComponent } from 'vue'

export const IconTitleCardContainerStub = defineComponent({
  name: 'IconTitleCardContainer',
  props: {
    title: String,
    titleIcon: String,
    required: { type: Boolean, default: false },
    backgroundColor: {
      type: String as PropType<'var(--card2)' | 'var(--other-background-base)'>,
      default: 'var(--card2)'
    },
    collapsible: { type: Boolean, default: false },
    collapsed: { type: Boolean, default: false },
    titleOnly: { type: Boolean, default: false },
  },
  template: `
    <div data-testid="form-field-card-container">
      <slot name="title" />
      <slot />
    </div>
  `,
})
