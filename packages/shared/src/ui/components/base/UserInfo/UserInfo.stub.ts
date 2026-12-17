import type { UserInfoType } from '#shared/ui/components/base/UserInfo/UserInfo.type'
import type { PropType } from 'vue'
import { defineComponent } from 'vue'

export const UserInfoStub = defineComponent({
  name: 'UserInfo',
  props: {
    user: {
      type: Object as PropType<UserInfoType>,
      required: true,
    },
    hoverable: {
      type: Boolean,
      default: false,
    },
  },
  template: `
    <div data-testid="user-info" :data-user-id="user.id">
      <div v-if="user.profilePictureId" data-testid="profile-picture" />
      <div v-else data-testid="default-account-icon" />
      <span data-testid="name" :class="{ 'av-link': hoverable }">
        {{ user.firstName }} {{ user.lastName }}
      </span>
      <span data-testid="email">{{ user.email }}</span>
    </div>
  `,
})
