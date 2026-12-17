import type { UserInfoType } from '@avenirs-esr/shared'
import type { EActivityRight } from '@avenirs-esr/shared/api/avenir-esr'
import type { PropType } from 'vue'

export const ActivityRightsUserRowStub = defineComponent({
  name: 'ActivityRightsUserRow',
  template: '<div data-testid="activity-rights-user-row-stub"></div>',
  props: {
    user: {
      type: Object as PropType<UserInfoType>,
      required: true,
    },
    modelValue: {
      type: Array as PropType<EActivityRight[]>,
      default: () => [],
    },
  },
  emits: ['update:modelValue', 'delete'],
})
