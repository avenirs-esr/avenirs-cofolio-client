import type { ExternalUserAffiliationOverviewDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { VueWrapper } from '@vue/test-utils'
import type {
  UsePaginatedAffiliationsParams,
  UsePaginatedAffiliationsResult,
} from '@/features/staff/admin/composables/use-paginated-affiliations/use-paginated-affiliations'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { BaseApiException, Entity, FilterEntityStub, PaginationStub, QuerySuspenseStub } from '@avenirs-esr/shared'
import { EGroupType, EUniverse, EUserCategory } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { UsersOverviewListStub } from '@/features/staff/admin/components/base/UsersOverviewList/UsersOverviewList.stub'
import UsersList from '@/features/staff/admin/components/dataDisplay/UsersList/UsersList.vue'
import { usePaginatedAffiliations } from '@/features/staff/admin/composables/use-paginated-affiliations/use-paginated-affiliations'

const mockError = new BaseApiException('error')

const mockUsers: ExternalUserAffiliationOverviewDTO[] = [{
  id: 'user-1',
  firstName: 'ALICE',
  lastName: 'DUPONT',
  email: 'alice.dupont@example.com',
  profilePictureId: undefined,
  hasConnected: true,
  universes: [EUniverse.STAFF],
  categories: [EUserCategory.STAFF],
  groups: [
    {
      id: 'p-1',
      name: 'Formation 1',
      type: EGroupType.PROGRAM,
      usersCount: 10,
    },
    {
      id: 'g-1',
      name: 'Groupe 1',
      type: EGroupType.STUDENT_GROUP,
      usersCount: 5,
    },
  ],
  institutions: [],
}]

const mockPageInfo = {
  page: 0,
  pageSize: 12,
  totalElements: mockUsers.length,
  totalPages: 1,
}

const mockUsersCurrentPage = ref(0)
const mockUsersPageSizeSelected = ref(12)

const defaultPaginatedResult = {
  users: computed(() => mockUsers),
  pageInfo: computed(() => mockPageInfo),
  isFetching: ref(false),
  error: ref(null),
  pageSizeSelected: computed(() => 12),
  onUpdateCurrentPage: vi.fn(),
  onUpdatePageSize: vi.fn(),
} as unknown as UsePaginatedAffiliationsResult

vi.mock('@/features/staff/admin/composables/use-paginated-affiliations/use-paginated-affiliations', () => ({
  usePaginatedAffiliations: vi.fn(),
}))

vi.mock('@/features/staff/admin/stores/users.store', () => ({
  useStaffAdminUsersStore: () => ({
    usersCurrentPage: mockUsersCurrentPage,
    usersPageSizeSelected: mockUsersPageSizeSelected,
  }),
}))

const mockUsePaginatedAffiliations = vi.mocked(usePaginatedAffiliations)

BddTest().given('a users list', () => {
  let wrapper: VueWrapper<InstanceType<typeof UsersList>>

  const stubs = {
    QuerySuspense: QuerySuspenseStub,
    Pagination: PaginationStub,
    UsersOverviewList: UsersOverviewListStub,
    FilterEntity: FilterEntityStub,
  }

  const mountWith = async ({
    categories,
    institutionIds,
    groupIds,
    groupUsersMode,
    paginatedResult = defaultPaginatedResult,
    slots,
  }: {
    categories?: UsePaginatedAffiliationsParams['categoriesRef'] extends { value: infer T } ? T : never
    institutionIds?: string[]
    groupIds?: string[]
    groupUsersMode?: boolean
    paginatedResult?: UsePaginatedAffiliationsResult
    slots?: Record<string, string>
  } = {}) => {
    vi.clearAllMocks()
    mockUsePaginatedAffiliations.mockReturnValue(paginatedResult)

    wrapper = mountComponent(UsersList, {
      props: {
        categories,
        institutionIds,
        groupIds,
        groupUsersMode,
      },
      slots,
      global: { stubs },
    })

    await flushPromises()
  }

  const getQuerySuspense = () => wrapper.findComponent(QuerySuspenseStub)
  const getPagination = () => wrapper.findComponent(PaginationStub)
  const getUsersOverviewList = () => wrapper.findComponent(UsersOverviewListStub)
  const getFilterEntity = () => wrapper.findComponent(FilterEntityStub)

  beforeEach(async () => {
    mockUsersCurrentPage.value = 0
    mockUsersPageSizeSelected.value = 12
    await mountWith()
  })

  BddTest().when('the component is rendered', () => {
    BddTest().then('it should render FilterEntity with the expected configuration', () => {
      expect(getFilterEntity().exists()).toBe(true)
      expect(getFilterEntity().props('search')).toBeUndefined()
      expect(getFilterEntity().props('entity')).toBe(Entity.INSTITUTION_USER)
      expect(getFilterEntity().props('withSearch')).toBe(true)
    })

    BddTest().then('it should pass the users state to QuerySuspense', () => {
      expect(getQuerySuspense().props('isEmpty')).toBe(false)
      expect(getQuerySuspense().props('isLoading')).toBe(false)
      expect(getQuerySuspense().props('error')).toBe(null)
      expect(getQuerySuspense().props('preserveContent')).toBe(true)
    })

    BddTest().then('it should pass the expected parameters to the paginated composable', () => {
      const params = mockUsePaginatedAffiliations.mock.calls[0][0]

      expect(params.keywordRef.value).toBeUndefined()
      expect(params.categoriesRef.value).toBeUndefined()
      expect(params.institutionIdsRef.value).toBeUndefined()
      expect(params.groupIdsRef.value).toBeUndefined()
      expect(params.pageRef.value).toBe(0)
      expect(params.pageSizeRef.value).toBe(12)
    })

    BddTest().then('it should render the pagination', () => {
      expect(getPagination().exists()).toBe(true)
      expect(getPagination().props('pageInfo')).toBe(mockPageInfo)
      expect(getPagination().props('pageSizeSelected')).toBe(12)
      expect(getPagination().props('onUpdateCurrentPage')).toBe(defaultPaginatedResult.onUpdateCurrentPage)
      expect(getPagination().props('onUpdatePageSize')).toBe(defaultPaginatedResult.onUpdatePageSize)
    })

    BddTest().then('it should pass the mapped user rows to UsersOverviewList', () => {
      expect(getUsersOverviewList().props('rows')).toStrictEqual(
        mockUsers.map(user => ({
          id: user.id,
          institutions: user.institutions,
          user: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            profilePictureId: user.profilePictureId,
          },
          formations: [mockUsers[0].groups[0]],
          groups: [mockUsers[0].groups[1]],
          categories: user.categories,
        })),
      )
    })

    BddTest().then('it should pass the columns to UsersOverviewList', () => {
      expect(getUsersOverviewList().props('columns')).toStrictEqual([
        { key: 'user', label: 'Utilisateur(rice)s', width: '34%' },
        { key: 'formations', label: 'Formations', width: '22%' },
        { key: 'groups', label: 'Groupes', width: '22%' },
        { key: 'categories', label: 'Rôles', width: '22%' },
      ])
    })

    BddTest().then('it should not render the empty state when users exist', () => {
      expect(getQuerySuspense().props('isEmpty')).toBe(false)
    })
  })

  BddTest().when('the user enters a keyword in FilterEntity', () => {
    beforeEach(async () => {
      mockUsersCurrentPage.value = 2
      await mountWith()

      const params = mockUsePaginatedAffiliations.mock.calls[0][0]
      params.keywordRef.value = 'alice'

      await flushPromises()
    })

    BddTest().then('it should pass the keyword to the paginated composable', () => {
      const params = mockUsePaginatedAffiliations.mock.calls[0][0]

      expect(params.keywordRef.value).toBe('alice')
    })
  })

  BddTest().when('the component receives search filters', () => {
    const categories = [EUserCategory.STUDENT]
    const institutionIds = ['institution-1']
    const groupIds = ['group-1']

    beforeEach(async () => {
      await mountWith({
        categories,
        institutionIds,
        groupIds,
      })
    })

    BddTest().then('it should pass the filters to the paginated composable', () => {
      const params = mockUsePaginatedAffiliations.mock.calls[0][0]

      expect(params.categoriesRef.value).toStrictEqual(categories)
      expect(params.institutionIdsRef.value).toStrictEqual(institutionIds)
      expect(params.groupIdsRef.value).toStrictEqual(groupIds)
    })
  })

  BddTest().when('group users mode is enabled', () => {
    beforeEach(async () => {
      await mountWith({ groupUsersMode: true })
    })

    BddTest().then('it should pass empty formations and groups in rows to UsersOverviewList', () => {
      expect(getUsersOverviewList().props('rows')).toStrictEqual(
        mockUsers.map(user => ({
          id: user.id,
          institutions: user.institutions,
          user: {
            id: user.id,
            firstName: user.firstName,
            lastName: user.lastName,
            email: user.email,
            profilePictureId: user.profilePictureId,
          },
          formations: [],
          groups: [],
          categories: user.categories,
        })),
      )
    })

    BddTest().then('it should pass the expected columns to UsersOverviewList', () => {
      expect(getUsersOverviewList().props('columns')).toStrictEqual([
        { key: 'user', label: 'Utilisateur(rice)s', width: '80%' },
        { key: 'categories', label: 'Rôles', width: '20%' },
      ])
    })

    BddTest().then('it should pass groupUsersMode to UsersOverviewList', () => {
      expect(getUsersOverviewList().props('groupUsersMode')).toBe(true)
    })
  })

  BddTest().when('default slot content is provided', () => {
    beforeEach(async () => {
      await mountWith({
        slots: {
          default: '<div data-testid="custom-slot-content">Slot</div>',
        },
      })
    })

    BddTest().then('it should render the slotted content', () => {
      expect(wrapper.find('[data-testid="custom-slot-content"]').exists()).toBe(true)
    })
  })

  BddTest().when('the affiliations query returns no users', () => {
    const emptyResult = {
      ...defaultPaginatedResult,
      users: computed(() => []),
      pageInfo: computed(() => undefined),
    } as unknown as UsePaginatedAffiliationsResult

    beforeEach(async () => {
      await mountWith({ paginatedResult: emptyResult })
    })

    BddTest().then('it should pass the empty state to QuerySuspense', () => {
      expect(getQuerySuspense().props('isEmpty')).toBe(true)
      expect(getQuerySuspense().props('emptyStateMessage')).toBe('Aucun résultat')
    })

    BddTest().then('it should not render pagination when page info is missing', () => {
      expect(getPagination().exists()).toBe(false)
    })

    BddTest().then('it should not render UsersOverviewList', () => {
      expect(getUsersOverviewList().exists()).toBe(false)
    })
  })

  BddTest().when('the affiliations query returns an error', () => {
    beforeEach(async () => {
      await mountWith({
        paginatedResult: {
          ...defaultPaginatedResult,
          error: ref(mockError),
        } as UsePaginatedAffiliationsResult,
      })
    })

    BddTest().then('it should pass the error to QuerySuspense', () => {
      expect(getQuerySuspense().props('error')).toBe(mockError)
      expect(getQuerySuspense().props('isLoading')).toBe(false)
      expect(getQuerySuspense().props('isEmpty')).toBe(false)
    })
  })

  BddTest().when('the affiliations query is fetching', () => {
    beforeEach(async () => {
      await mountWith({
        paginatedResult: {
          ...defaultPaginatedResult,
          isFetching: ref(true),
        } as UsePaginatedAffiliationsResult,
      })
    })

    BddTest().then('it should pass the loading state to QuerySuspense', () => {
      expect(getQuerySuspense().props('isLoading')).toBe(true)
    })
  })

  BddTest().when('the user resets the filters', () => {
    BddTest().then('it should emit resetFilters', async () => {
      await getFilterEntity().vm.$emit('resetFilters')

      expect(wrapper.emitted('resetFilters')).toHaveLength(1)
    })
  })
})
