import type { VueWrapper } from '@vue/test-utils'
import { AvButtonStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { DetailPageTitleStub, InstitutionAdminsContainerStub } from '@avenirs-esr/shared'
import { INVALID_INSTITUTION_ID } from '@avenirs-esr/shared/mocks/fixtures/institutions'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { ROUTES } from '@/constants'
import PrimaryInstitutionDetailsView from '@/features/primary-institutions/views/PrimaryInstitutionDetailsView/PrimaryInstitutionDetailsView.vue'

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

BddTest().given('a PrimaryInstitutionDetailsView component', () => {
  let wrapper: VueWrapper<InstanceType<typeof PrimaryInstitutionDetailsView>>

  const institutionId = 'institution-3'

  const stubs = {
    DetailPageTitle: DetailPageTitleStub,
    AvButton: AvButtonStub,
    InstitutionAdminsContainer: InstitutionAdminsContainerStub
  }

  const mountView = async (id = institutionId) => {
    push.mockReset()

    wrapper = mountComponent(PrimaryInstitutionDetailsView, {
      props: { id },
      global: { stubs },
    })

    await flushPromises()
  }

  const getDetailPageTitle = () => wrapper.findComponent(DetailPageTitleStub)
  const getAvButton = () => wrapper.findComponent(AvButtonStub)
  const getInstitutionAdminsContainer = () => wrapper.findComponent(InstitutionAdminsContainerStub)

  beforeEach(async () => {
    await mountView()
  })

  BddTest().when('the institution is successfully loaded', () => {
    BddTest().then('it should render the DetailPageTitle component', () => {
      expect(getDetailPageTitle().exists()).toBe(true)
    })

    BddTest().then('it should display the institution name as title', () => {
      expect(getDetailPageTitle().props('title')).toBe('Établissement 3')
    })

    BddTest().then('it should display the institution name in trailing links', () => {
      expect(getDetailPageTitle().props('trailingLinks')).toEqual([
        { text: 'Établissement 3' },
      ])
    })

    BddTest().then('it should render the update button', () => {
      expect(getAvButton().exists()).toBe(true)
    })

    BddTest().then('it should pass the update label to AvButton', () => {
      expect(getAvButton().props('label')).toBeTruthy()
    })

    BddTest().then('it should enable the update button', () => {
      expect(getAvButton().props('disabled')).toBe(false)
    })

    BddTest().then('it should pass the institution id to the administrators container', () => {
      expect(getInstitutionAdminsContainer().props('id')).toBe(institutionId)
    })

    BddTest().then('it should update the administrators container when the institution id changes', async () => {
      await wrapper.setProps({ id: 'institution-4' })

      expect(getInstitutionAdminsContainer().props('id')).toBe('institution-4')
    })

    BddTest().then('it should navigate to the update page when clicking the button', async () => {
      await getAvButton().trigger('click')

      expect(push).toHaveBeenCalledWith({
        name: ROUTES.PRIMARY_INSTITUTION_UPDATE.name,
        params: { id: institutionId },
      })
    })
  })

  BddTest().when('the institution cannot be loaded', () => {
    beforeEach(async () => {
      await mountView(INVALID_INSTITUTION_ID)
    })

    BddTest().then('it should disable the update button', () => {
      expect(getAvButton().props('disabled')).toBe(true)
    })

    BddTest().then('it should display the generic error tooltip', () => {
      expect(getAvButton().props('disabledTooltip')).toBeTruthy()
    })
  })
})
