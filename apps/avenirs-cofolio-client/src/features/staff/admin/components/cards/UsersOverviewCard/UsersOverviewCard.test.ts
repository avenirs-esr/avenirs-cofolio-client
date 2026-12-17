import type { UserInfoType } from '@avenirs-esr/shared'
import type { GroupOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { CardStub } from '@avenirs-esr/shared'
import { EGroupType, EUserCategory } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { RouterLinkStub } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import { UserCategoryBadgeStub } from '@/features/staff/admin/components/badges/UserCategoryBadge/UserCategoryBadge.stub'
import { GroupNameStub } from '@/features/staff/admin/components/base/GroupName/GroupName.stub'
import { UserInfoWrapperStub } from '@/features/staff/admin/components/base/UserInfoWrapper/UserInfoWrapper.stub'
import UsersOverviewCard from '@/features/staff/admin/components/cards/UsersOverviewCard/UsersOverviewCard.vue'

BddTest().given('a users overview card', () => {
  let wrapper: VueWrapper<InstanceType<typeof UsersOverviewCard>>

  const mockUser: UserInfoType = {
    id: 'user-1',
    firstName: 'ALICE',
    lastName: 'DUPONT',
    email: 'alice.dupont@example.com',
  }

  const mockFormations: GroupOverviewDTO[] = [
    { id: 'f-1', name: 'Master Informatique', type: EGroupType.PROGRAM, usersCount: 10 },
    { id: 'f-2', name: 'Licence Pro', type: EGroupType.PROGRAM, usersCount: 5 },
  ]

  const mockGroups: GroupOverviewDTO[] = [
    { id: 'g-1', name: 'Groupe A', type: EGroupType.STUDENT_GROUP, usersCount: 15 },
    { id: 'g-2', name: 'Groupe B', type: EGroupType.STUDENT_GROUP, usersCount: 20 },
  ]

  const mockCategories: EUserCategory[] = [EUserCategory.STAFF, EUserCategory.STUDENT]

  const stubs = {
    RouterLink: RouterLinkStub,
    Card: CardStub,
    UserInfoWrapper: UserInfoWrapperStub,
    GroupName: GroupNameStub,
    UserCategoryBadge: UserCategoryBadgeStub,
  }

  const mountWith = async (options: {
    user?: UserInfoType
    formations?: GroupOverviewDTO[]
    groups?: GroupOverviewDTO[]
    categories?: EUserCategory[]
  } = {}) => {
    const {
      user = mockUser,
      formations = [],
      groups = [],
      categories = [],
    } = options

    wrapper = mountComponent(UsersOverviewCard, {
      props: { user, formations, groups, categories },
      global: { stubs },
    })
  }

  const getRouterLink = () => wrapper.findComponent(RouterLinkStub)
  const getCard = () => wrapper.find('[data-testid="users-overview-card"]')
  const getUserInfo = () => wrapper.findComponent(UserInfoWrapperStub)
  const getFormations = () => wrapper.find('[data-testid="formations"]')
  const getGroups = () => wrapper.find('[data-testid="groups"]')
  const getCategories = () => wrapper.find('[data-testid="categories"]')

  BddTest().when('the component is rendered on user list route without formations and groups', () => {
    beforeEach(async () => {
      await mountWith()
    })

    BddTest().then('it should render the user information with navigation', () => {
      expect(getUserInfo().exists()).toBe(true)
      expect(getUserInfo().props('user')).toEqual(mockUser)
      expect(getUserInfo().props('withNav')).toBe(true)
    })

    BddTest().then('it should expose the user id on the card', () => {
      expect(getCard().attributes('data-user-id')).toBe(mockUser.id)
    })

    BddTest().then('it should not make the whole card a link', () => {
      expect(getRouterLink().exists()).toBe(false)
    })

    BddTest().then('it should not render formations, groups or categories', () => {
      expect(getFormations().exists()).toBe(false)
      expect(getGroups().exists()).toBe(false)
      expect(getCategories().exists()).toBe(false)
    })
  })

  BddTest().when('the component is rendered with formations and groups', () => {
    beforeEach(async () => {
      await mountWith({ formations: mockFormations, groups: mockGroups })
    })

    BddTest().then('it should display formations with label and a navigable name per formation', () => {
      expect(getFormations().text()).toContain('Formations')

      const formationNames = getFormations().findAllComponents(GroupNameStub)
      expect(formationNames).toHaveLength(mockFormations.length)
      expect(formationNames[0].props('group')).toStrictEqual(mockFormations[0])
      expect(formationNames[0].props('withNav')).toBe(true)
      expect(formationNames[1].props('group')).toStrictEqual(mockFormations[1])
      expect(formationNames[1].props('withNav')).toBe(true)
    })

    BddTest().then('it should display groups with label and a navigable name per group', () => {
      expect(getGroups().text()).toContain('Groupes')

      const groupNames = getGroups().findAllComponents(GroupNameStub)
      expect(groupNames).toHaveLength(mockGroups.length)
      expect(groupNames[0].props('group')).toStrictEqual(mockGroups[0])
      expect(groupNames[0].props('withNav')).toBe(true)
      expect(groupNames[1].props('group')).toStrictEqual(mockGroups[1])
      expect(groupNames[1].props('withNav')).toBe(true)
    })

    BddTest().then('it should not make the whole card a link', () => {
      expect(getRouterLink().exists()).toBe(false)
    })
  })

  BddTest().when('the component is rendered with categories', () => {
    beforeEach(async () => {
      await mountWith({ categories: mockCategories })
    })

    BddTest().then('it should render a badge per category', () => {
      const badges = wrapper.findAllComponents(UserCategoryBadgeStub)
      expect(badges).toHaveLength(2)
      expect(badges[0].props('category')).toBe(EUserCategory.STAFF)
      expect(badges[1].props('category')).toBe(EUserCategory.STUDENT)
    })
  })
})
