import type { VueWrapper } from '@vue/test-utils'
import { AvCancelConfirmButtonsStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { InstitutionAdminsContainerStub, PendingAdminStatus, UpdateInProgressBadgeStub, UpdatePageTitleStub } from '@avenirs-esr/shared'
import { createMockedAffiliations } from '@avenirs-esr/shared/mocks/fixtures/affiliations'
import { INVALID_INSTITUTION_ID } from '@avenirs-esr/shared/mocks/fixtures/institutions'
import { addInstitutionAdministratorsErrorHandler, resetMockedInstitutionAdministrators } from '@avenirs-esr/shared/mocks/msw/institutions'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { server } from '@/__mocks__/msw/server'
import { ROUTES } from '@/constants'
import PrimaryInstitutionUpdateView from '@/features/primary-institutions/views/PrimaryInstitutionUpdateView/PrimaryInstitutionUpdateView.vue'

const { push, mockAddErrorMessage, mockAddSuccessMessage } = vi.hoisted(() => ({
  push: vi.fn(),
  mockAddErrorMessage: vi.fn(),
  mockAddSuccessMessage: vi.fn(),
}))

vi.mock('@avenirs-esr/shared', async importOriginal => ({
  ...await importOriginal<typeof import('@avenirs-esr/shared')>(),
  useToasterStore: () => ({
    addErrorMessage: mockAddErrorMessage,
    addSuccessMessage: mockAddSuccessMessage,
  }),
}))

vi.mock('vue-router', async (importOriginal) => {
  const actual = await importOriginal<typeof import('vue-router')>()

  return {
    ...actual,
    useRouter: () => ({ push }),
  }
})

BddTest().given('a PrimaryInstitutionUpdateView component', () => {
  let wrapper: VueWrapper<InstanceType<typeof PrimaryInstitutionUpdateView>>

  const institutionId = 'institution-3'
  const onVueError = vi.fn()

  const stubs = {
    UpdatePageTitle: UpdatePageTitleStub,
    UpdateInProgressBadge: UpdateInProgressBadgeStub,
    AvCancelConfirmButtons: AvCancelConfirmButtonsStub,
    InstitutionAdminsContainer: InstitutionAdminsContainerStub,
  }

  const mountView = async (id = institutionId) => {
    push.mockReset()
    mockAddErrorMessage.mockReset()
    mockAddSuccessMessage.mockReset()
    onVueError.mockReset()
    wrapper?.unmount()
    wrapper = mountComponent(PrimaryInstitutionUpdateView, {
      props: { id },
      global: { stubs, config: { errorHandler: onVueError } },
    }, { useTanstack: true })

    await flushPromises()
  }

  const getUpdatePageTitle = () => wrapper.findComponent(UpdatePageTitleStub)
  const getUpdateInProgressBadge = () => wrapper.findComponent(UpdateInProgressBadgeStub)
  const getCancelConfirmButtons = () => wrapper.findComponent(AvCancelConfirmButtonsStub)
  const getAdminsContainer = () => wrapper.getComponent(InstitutionAdminsContainerStub)
  const selectedUser = createMockedAffiliations()[0]
  const pendingAdmin = {
    externalUserId: selectedUser.id,
    firstName: selectedUser.firstName,
    lastName: selectedUser.lastName,
    email: selectedUser.email,
    status: PendingAdminStatus.ADD,
  }

  beforeEach(async () => {
    await mountView()
  })

  afterEach(() => {
    wrapper?.unmount()
    server.resetHandlers()
    resetMockedInstitutionAdministrators()
  })

  BddTest().when('the institution is successfully loaded', () => {
    BddTest().then('it should render the UpdatePageTitle component', () => {
      expect(getUpdatePageTitle().exists()).toBe(true)
    })

    BddTest().then('it should display the institution name as title', () => {
      expect(getUpdatePageTitle().props('title')).toBe('Établissement 3')
    })

    BddTest().then('it should display the institution name and update label in trailing links', () => {
      expect(getUpdatePageTitle().props('trailingLinks')).toEqual([
        {
          text: 'Établissement 3',
          to: {
            name: ROUTES.PRIMARY_INSTITUTION_DETAILS.name,
            params: { id: institutionId },
          },
        },
        { text: 'Modifier' },
      ])
    })

    BddTest().then('it should render the UpdateInProgressBadge component', () => {
      expect(getUpdateInProgressBadge().exists()).toBe(true)
    })

    BddTest().then('it should display the UpdateInProgressBadge', () => {
      expect(getUpdateInProgressBadge().props('show')).toBe(true)
    })

    BddTest().then('it should render the cancel and confirm buttons', () => {
      expect(getCancelConfirmButtons().exists()).toBe(true)
    })

    BddTest().then('it should pass the cancel and confirm labels', () => {
      expect(getCancelConfirmButtons().props('cancelLabel')).toBeTruthy()
      expect(getCancelConfirmButtons().props('confirmLabel')).toBeTruthy()
    })

    BddTest().then('it should disable confirmation when no administrators are selected', () => {
      expect(getCancelConfirmButtons().props('confirmDisabled')).toBe(true)
      expect(getAdminsContainer().props('editMode')).toBe(true)
    })

    BddTest().when('administrators are selected for addition', () => {
      beforeEach(async () => {
        getAdminsContainer().vm.$emit('update:pendingAdmins', [pendingAdmin])
        await wrapper.vm.$nextTick()
      })

      BddTest().then('it displays a success message when the administrators are added', async () => {
        getCancelConfirmButtons().vm.$emit('confirm')
        await vi.waitFor(() => {
          expect(mockAddSuccessMessage).toHaveBeenCalled()
        })
        expect(mockAddErrorMessage).not.toHaveBeenCalled()
      })

      BddTest().then('it displays an error message when adding administrators fails', async () => {
        server.use(addInstitutionAdministratorsErrorHandler)
        getCancelConfirmButtons().vm.$emit('confirm')
        await vi.waitFor(() => {
          expect(mockAddErrorMessage).toHaveBeenCalled()
        })
        expect(mockAddSuccessMessage).not.toHaveBeenCalled()
      })
    })

    BddTest().then('it should navigate to the institution details page when cancelling', async () => {
      await getCancelConfirmButtons().vm.$emit('cancel')

      expect(push).toHaveBeenCalledWith({
        name: ROUTES.PRIMARY_INSTITUTION_DETAILS.name,
        params: { id: institutionId },
      })
    })
  })

  BddTest().when('the institution cannot be loaded', () => {
    beforeEach(async () => {
      await mountView(INVALID_INSTITUTION_ID)
    })

    BddTest().then('it should disable the confirm button', () => {
      expect(getCancelConfirmButtons().props('confirmDisabled')).toBe(true)
    })

    BddTest().then('it should display the generic error tooltip', () => {
      expect(getCancelConfirmButtons().props('confirmDisabledTooltip')).toBeTruthy()
    })
  })
})
