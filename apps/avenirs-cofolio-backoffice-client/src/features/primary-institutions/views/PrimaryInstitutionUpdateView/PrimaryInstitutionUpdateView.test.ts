import type { VueWrapper } from '@vue/test-utils'
import { AvCancelConfirmButtonsStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { UpdateInProgressBadgeStub, UpdatePageTitleStub } from '@avenirs-esr/shared'
import { INVALID_INSTITUTION_ID } from '@avenirs-esr/shared/mocks/fixtures/institutions'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { ROUTES } from '@/constants'
import PrimaryInstitutionUpdateView from '@/features/primary-institutions/views/PrimaryInstitutionUpdateView/PrimaryInstitutionUpdateView.vue'

const { push } = vi.hoisted(() => ({
  push: vi.fn(),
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

  const stubs = {
    UpdatePageTitle: UpdatePageTitleStub,
    UpdateInProgressBadge: UpdateInProgressBadgeStub,
    AvCancelConfirmButtons: AvCancelConfirmButtonsStub,
  }

  const mountView = async (id = institutionId) => {
    push.mockReset()

    wrapper = mountComponent(PrimaryInstitutionUpdateView, {
      props: { id },
      global: { stubs },
    })

    await flushPromises()
  }

  const getUpdatePageTitle = () => wrapper.findComponent(UpdatePageTitleStub)
  const getUpdateInProgressBadge = () => wrapper.findComponent(UpdateInProgressBadgeStub)
  const getCancelConfirmButtons = () => wrapper.findComponent(AvCancelConfirmButtonsStub)

  beforeEach(async () => {
    await mountView()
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

    BddTest().then('it should enable the confirm button', () => {
      expect(getCancelConfirmButtons().props('confirmDisabled')).toBe(false)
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
