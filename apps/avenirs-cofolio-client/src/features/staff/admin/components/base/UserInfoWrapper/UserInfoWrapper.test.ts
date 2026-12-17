import type { UserInfoType } from '@avenirs-esr/shared'
import type { VueWrapper } from '@vue/test-utils'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { UserInfoStub } from '@avenirs-esr/shared'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises, RouterLinkStub } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import { ROUTES } from '@/common/constants'
import UserInfoWrapper from '@/features/staff/admin/components/base/UserInfoWrapper/UserInfoWrapper.vue'

const mockIsStaffAdminGroupsRoute = ref(false)

vi.mock('@/common/composables/use-identify-route/use-identitfy-route', () => ({
  useIdentifyRoute: () => ({
    isStaffAdminGroupsRoute: mockIsStaffAdminGroupsRoute,
  }),
}))

const mockRoute = {
  params: { id: 'group-123' },
}

vi.mock('vue-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue-router')>()

  return {
    ...actual,
    useRoute: () => mockRoute,
  }
})

BddTest().given('a user information wrapper component', () => {
  let wrapper: VueWrapper<InstanceType<typeof UserInfoWrapper>>

  const user: UserInfoType = {
    id: 'user-1',
    firstName: 'ALICE',
    lastName: 'DUPONT',
    email: 'alice.dupont@example.com',
    profilePictureId: undefined,
  }

  const mountWith = async (withNav = false) => {
    wrapper = mountComponent(UserInfoWrapper, {
      props: { user, withNav },
      global: {
        stubs: {
          RouterLink: RouterLinkStub,
          UserInfo: UserInfoStub,
        },
      },
    })

    await flushPromises()
  }

  const getContainer = () => wrapper.find('[data-testid="user-info-wrapper"]')
  const getRouterLink = () => wrapper.findComponent(RouterLinkStub)
  const getUserInfo = () => wrapper.findComponent({ name: 'UserInfo' })

  beforeEach(() => {
    mockIsStaffAdminGroupsRoute.value = false
  })

  BddTest().when('the component is mounted without navigation', () => {
    beforeEach(async () => {
      await mountWith()
    })

    BddTest().then('it should render a div instead of a router link', () => {
      expect(getRouterLink().exists()).toBe(false)
      expect(getContainer().element.tagName).toBe('DIV')
    })

    BddTest().then('it should expose the user id on the container', () => {
      expect(getContainer().attributes('data-user-id')).toBe(user.id)
    })

    BddTest().then('it should pass the user to UserInfo', () => {
      expect(getUserInfo().props('user')).toStrictEqual(user)
    })

    BddTest().then('it should disable hoverable on UserInfo', () => {
      expect(getUserInfo().props('hoverable')).toBe(false)
    })
  })

  BddTest().when('the component is mounted with navigation on a user route', () => {
    beforeEach(async () => {
      await mountWith(true)
    })

    BddTest().then('it should render a router link', () => {
      expect(getRouterLink().exists()).toBe(true)
    })

    BddTest().then('it should link to the user detail page', () => {
      expect(getRouterLink().props('to')).toStrictEqual({
        name: ROUTES.STAFF.ADMIN.USER.name,
        params: { id: user.id },
      })
    })

    BddTest().then('it should enable hoverable on UserInfo', () => {
      expect(getUserInfo().props('hoverable')).toBe(true)
    })
  })

  BddTest().when('the component is mounted with navigation on a group route', () => {
    beforeEach(async () => {
      mockIsStaffAdminGroupsRoute.value = true
      await mountWith(true)
    })

    BddTest().then('it should link to the group user detail page', () => {
      expect(getRouterLink().props('to')).toStrictEqual({
        name: ROUTES.STAFF.ADMIN.GROUP.USER.name,
        params: { userId: user.id, groupId: 'group-123' },
      })
    })

    BddTest().then('it should enable hoverable on UserInfo', () => {
      expect(getUserInfo().props('hoverable')).toBe(true)
    })
  })
})
