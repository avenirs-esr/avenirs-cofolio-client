import type { VueWrapper } from '@vue/test-utils'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { InstitutionsTableStub, PageTitleStub } from '@avenirs-esr/shared'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { beforeEach, expect } from 'vitest'
import PrimaryInstitutionsView from '@/features/primary-institutions/views/PrimaryInstitutionsView/PrimaryInstitutionsView.vue'

BddTest().given('a PrimaryInstitutionsView component', () => {
  let wrapper: VueWrapper<InstanceType<typeof PrimaryInstitutionsView>>

  const stubs = {
    PageTitle: PageTitleStub,
    InstitutionsTable: InstitutionsTableStub,
  }

  const getPageTitle = () => wrapper.findComponent(PageTitleStub)
  const getInstitutionsTable = () => wrapper.findComponent(InstitutionsTableStub)

  beforeEach(() => {
    wrapper = mountComponent(PrimaryInstitutionsView, {
      global: { stubs },
    })
  })

  BddTest().when('the view is rendered', () => {
    BddTest().then('it should render the page title', () => {
      expect(getPageTitle().exists()).toBe(true)
    })

    BddTest().then('it should pass the correct title translation key to PageTitle', () => {
      const titleProp = getPageTitle().props('title')
      expect(titleProp).toBeTruthy()
      expect(typeof titleProp).toBe('string')
    })

    BddTest().then('it should render the InstitutionsTable component', () => {
      expect(getInstitutionsTable().exists()).toBe(true)
    })

    BddTest().then('it should pass isPrimary prop to InstitutionsTable', () => {
      expect(getInstitutionsTable().props('isPrimary')).toBe(true)
    })
  })
})
