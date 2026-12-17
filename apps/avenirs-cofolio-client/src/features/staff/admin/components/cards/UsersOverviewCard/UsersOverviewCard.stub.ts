import type { UserInfoType } from '@avenirs-esr/shared'
import type { EUserCategory, GroupOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { PropType } from 'vue'

export const UsersOverviewCardStub = defineComponent({
  name: 'UsersOverviewCard',
  template: '<div data-testid="users-overview-card-stub"></div>',
  props: {
    user: {
      type: Object as PropType<UserInfoType>,
      required: true,
    },
    formations: {
      type: Array as PropType<GroupOverviewDTO[]>,
      default: () => [],
    },
    groups: {
      type: Array as PropType<GroupOverviewDTO[]>,
      default: () => [],
    },
    categories: {
      type: Array as PropType<EUserCategory[]>,
      default: () => [],
    }
  },
})
