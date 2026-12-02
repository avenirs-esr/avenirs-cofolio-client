import type { EDeclaredActivityStatus } from '@avenirs-esr/shared/api/avenir-esr'
import type { PropType } from 'vue'
import { AvInteractivePropsStub } from '@avenirs-esr/avenirs-dsav/test-utils'

export const SubActivityDetailedDropdownStub = defineComponent({
  name: 'SubActivityDetailedDropdown',
  props: {
    ...AvInteractivePropsStub,
    subDeclaredActivityId: {
      type: String,
      required: true,
    },
    status: {
      type: String as PropType<EDeclaredActivityStatus>,
      required: true,
    },
  },
  template: '<div data-testid="sub-activity-detailed-dropdown-stub" />',
})
