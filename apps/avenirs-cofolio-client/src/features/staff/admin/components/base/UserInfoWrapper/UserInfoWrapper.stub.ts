import type { UserInfoType } from '@avenirs-esr/shared'
import type { PropType } from 'vue'

export const UserInfoWrapperStub = defineComponent({
  name: 'UserInfoWrapper',
  props: {
    user: {
      type: Object as PropType<UserInfoType>,
      required: true,
    },
    withNav: {
      type: Boolean,
      default: false,
    },
  },
  template: `
    <div data-testid="user-info-wrapper" :data-user-id="user.id">
      <span data-testid="name">{{ user.firstName }} {{ user.lastName }}</span>
    </div>
  `,
})
