import type { VueWrapper } from '@vue/test-utils'
import { createMockedGetInstitutionAdministratorsResponse, createMockedInstitutionAdministratorUserDTO, INVALID_INSTITUTION_ID } from '#shared/__mocks__/fixtures/institutions.fixtures'
import { getInstitutionAdministratorsEmptyHandler, getInstitutionAdministratorsErrorHandler } from '#shared/__mocks__/msw/handlers/institutions.handlers'
import { server } from '#shared/__mocks__/msw/server'
import { ICONS } from '#shared/constants/icons'
import { mountComponent } from '#shared/test-utils/unit/mount-component'
import { UserInfoStub } from '#shared/ui/components/base/UserInfo/UserInfo.stub'
import { CardStub } from '#shared/ui/components/cards/Card/Card.stub'
import { IconTitleCardContainerStub } from '#shared/ui/components/cards/IconTitleCardContainer/IconTitleCardContainer.stub'
import { PendingAdminStatus } from '#shared/ui/components/containers/InstitutionAdminsContainer/InstitutionAdminsContainer.types'
import InstitutionAdminsContainer from '#shared/ui/components/containers/InstitutionAdminsContainer/InstitutionAdminsContainer.vue'
import { QuerySuspenseStub } from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.stub'
import InstitutionAddAdminSelect from '#shared/ui/components/interactions/selects/InstitutionAddAdminSelect/InstitutionAddAdminSelect.vue'
import { AvBadgeStub, AvButtonStub, AvSelectStub, AvTableStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { ref } from 'vue'

const mockIsMobile = ref(false)
const administrators = createMockedGetInstitutionAdministratorsResponse()

vi.mock('@avenirs-esr/avenirs-dsav', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/avenirs-dsav')>()

  return {
    ...actual,
    useAvBreakpoints: () => ({ isMobile: mockIsMobile }),
  }
})

BddTest().given('an institution administrators container', () => {
  let wrapper: VueWrapper<InstanceType<typeof InstitutionAdminsContainer>>

  const stubs = {
    AvBadge: AvBadgeStub,
    AvButton: AvButtonStub,
    AvSelect: AvSelectStub,
    AvTable: AvTableStub,
    Card: CardStub,
    IconTitleCardContainer: IconTitleCardContainerStub,
    QuerySuspense: QuerySuspenseStub,
    UserInfo: UserInfoStub,
  }

  const getQuerySuspense = () => wrapper.findComponent(QuerySuspenseStub)
  const getTable = () => wrapper.findComponent(AvTableStub)
  const getUsers = () => wrapper.findAllComponents(UserInfoStub)

  const mountWith = async (mobile = false) => {
    mockIsMobile.value = mobile
    wrapper = mountComponent(InstitutionAdminsContainer, {
      props: { id: 'institution-3' },
      global: { stubs },
    })

    await vi.waitFor(() => {
      expect(getQuerySuspense().props('isLoading')).toBe(false)
    })
  }

  afterEach(() => {
    wrapper?.unmount()
    server.resetHandlers()
  })

  BddTest().when('the administrators are loading', () => {
    BddTest().then('it forwards the loading state to QuerySuspense', () => {
      wrapper = mountComponent(InstitutionAdminsContainer, {
        props: { id: 'institution-3' },
        global: { stubs },
      })

      expect(getQuerySuspense().props('isLoading')).toBe(true)
      expect(wrapper.find('[data-testid="query-suspense-loading"]').exists()).toBe(true)
    })
  })

  BddTest().when('administrators have loaded on desktop', () => {
    beforeEach(async () => {
      await mountWith()
    })

    BddTest().then('it displays a titled container and the mapped administrator rows', () => {
      const container = wrapper.getComponent(IconTitleCardContainerStub)
      expect(container.props('title')).toBeTruthy()
      expect(container.props('titleIcon')).toBe(ICONS.ADMIN)
      expect(getQuerySuspense().props('isEmpty')).toBe(false)
      expect(getTable().props('rowKey')).toBe('id')
      expect(getTable().props('rows')).toEqual(administrators.map(admin => ({
        id: admin.externalUserId,
        user: {
          id: admin.externalUserId,
          firstName: admin.firstName,
          lastName: admin.lastName,
          email: admin.email,
        },
      })))
      expect(getTable().props('columns')).toEqual([
        expect.objectContaining({ key: 'user', label: expect.any(String) }),
      ])
    })

    BddTest().then('it renders the matching user details in each table row', () => {
      expect(getUsers()).toHaveLength(administrators.length)
      getUsers().forEach((user, index) => {
        expect(user.props('user')).toEqual({
          id: administrators[index]?.externalUserId,
          firstName: administrators[index]?.firstName,
          lastName: administrators[index]?.lastName,
          email: administrators[index]?.email,
        })
      })
    })

    BddTest().then('it reloads when the institution id changes', async () => {
      await wrapper.setProps({ id: INVALID_INSTITUTION_ID })
      await vi.waitFor(() => {
        expect(getQuerySuspense().props('error')).toBeTruthy()
      })
    })
  })

  BddTest().when('administrators have loaded on mobile', () => {
    beforeEach(async () => {
      await mountWith(true)
    })

    BddTest().then('it displays one card with user details per administrator instead of a table', () => {
      expect(getTable().exists()).toBe(false)
      expect(wrapper.find('[data-testid="institution-admins-cards"]').exists()).toBe(true)
      expect(wrapper.findAllComponents(CardStub)).toHaveLength(administrators.length)
      expect(getUsers().map(user => user.props('user'))).toEqual(administrators.map(admin => ({
        id: admin.externalUserId,
        firstName: admin.firstName,
        lastName: admin.lastName,
        email: admin.email,
      })))
    })
  })

  BddTest().when('the institution has no administrators', () => {
    beforeEach(async () => {
      server.use(getInstitutionAdministratorsEmptyHandler)
      await mountWith()
    })

    BddTest().then('it displays the empty state instead of the table', () => {
      expect(getQuerySuspense().props('isEmpty')).toBe(true)
      expect(wrapper.find('[data-testid="query-suspense-empty"]').exists()).toBe(true)
      expect(getTable().exists()).toBe(false)
    })
  })

  BddTest().when('an administrator is pending in edit mode', () => {
    const pendingAdmin = { ...createMockedInstitutionAdministratorUserDTO(10), status: PendingAdminStatus.ADD }

    beforeEach(async () => {
      wrapper = mountComponent(InstitutionAdminsContainer, {
        props: { id: 'institution-3', editMode: true, pendingAdmins: [pendingAdmin] },
        global: { stubs },
      })
      await vi.waitFor(() => {
        expect(getQuerySuspense().props('isLoading')).toBe(false)
      })
    })

    BddTest().then('it displays the pending user alongside existing administrators', () => {
      expect(wrapper.getComponent(InstitutionAddAdminSelect).props('modelValue')).toEqual([pendingAdmin])
      expect(getTable().props('rows')).toEqual([
        expect.objectContaining({ id: pendingAdmin.externalUserId, status: PendingAdminStatus.ADD }),
        ...administrators.map(admin => expect.objectContaining({
          id: admin.externalUserId,
          status: PendingAdminStatus.NONE,
        })),
      ])
      expect(getTable().props('columns')).toEqual([
        expect.objectContaining({ key: 'user' }),
        expect.objectContaining({ key: 'status' }),
        expect.objectContaining({ key: 'actions' }),
      ])
    })

    BddTest().then('cancelling the pending row removes it from the model', async () => {
      await wrapper.getComponent(AvButtonStub).trigger('click')
      expect(wrapper.emitted('update:pendingAdmins')?.at(-1)).toEqual([[]])
    })

    BddTest().then('it forwards changes from the select to the parent model', () => {
      wrapper.getComponent(InstitutionAddAdminSelect).vm.$emit('update:modelValue', [])
      expect(wrapper.emitted('update:pendingAdmins')?.at(-1)).toEqual([[]])
    })
  })

  BddTest().when('the administrators query fails', () => {
    beforeEach(async () => {
      server.use(getInstitutionAdministratorsErrorHandler)
      await mountWith()
    })

    BddTest().then('it forwards the error to QuerySuspense', () => {
      expect(getQuerySuspense().props('error')).toBeTruthy()
      expect(wrapper.find('[data-testid="query-suspense-error"]').exists()).toBe(true)
      expect(getTable().exists()).toBe(false)
    })
  })
})
