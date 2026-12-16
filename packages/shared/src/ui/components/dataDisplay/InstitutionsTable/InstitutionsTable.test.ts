import type { VueWrapper } from '@vue/test-utils'
import { createMockedInstitutionSummaryDTOs, MOCKED_INSTITUTIONS_TOTAL_ELEMENTS } from '#shared/__mocks__/fixtures/institutions.fixtures'
import { findAllInstitutionsErrorHandler } from '#shared/__mocks__/msw/handlers/institutions.handlers'
import { server } from '#shared/__mocks__/msw/server'
import { mountComponent } from '#shared/test-utils/unit/mount-component'
import { InstitutionNameStub } from '#shared/ui/components/base/InstitutionName/InstitutionName.stub'
import { QuerySuspenseStub } from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.stub'
import InstitutionsTable from '#shared/ui/components/dataDisplay/InstitutionsTable/InstitutionsTable.vue'
import { AvCardStub, AvTableStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { flushPromises } from '@vue/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { ref } from 'vue'

const mockInstitutions = createMockedInstitutionSummaryDTOs(MOCKED_INSTITUTIONS_TOTAL_ELEMENTS)
const mockIsMobile = ref(false)

vi.mock('@avenirs-esr/avenirs-dsav', async (importOriginal) => {
  const actual = await importOriginal<typeof import('@avenirs-esr/avenirs-dsav')>()

  return {
    ...actual,
    useAvBreakpoints: () => ({
      isMobile: mockIsMobile,
    }),
  }
})

BddTest().given('an InstitutionsTable component', () => {
  let wrapper: VueWrapper<InstanceType<typeof InstitutionsTable>>

  const stubs = {
    AvTable: AvTableStub,
    AvCard: AvCardStub,
    QuerySuspense: QuerySuspenseStub,
    InstitutionName: InstitutionNameStub,
  }

  const getQuerySuspense = () => wrapper.findComponent(QuerySuspenseStub)
  const getTable = () => wrapper.findComponent(AvTableStub)
  const getColumns = () => getTable().props('columns') as Array<{ key: string, label: string, width?: string }>
  const getCards = () => wrapper.findAllComponents(AvCardStub)
  const getInstitutionNames = () => wrapper.findAllComponents(InstitutionNameStub)

  const mountInstitutionsTable = async (
    props: { isPrimary?: boolean, baseRouteName?: string } = {},
    isMobile = false
  ) => {
    mockIsMobile.value = isMobile

    wrapper = mountComponent(InstitutionsTable, {
      props,
      global: { stubs },
    })

    await flushPromises()
  }

  afterEach(() => {
    server.resetHandlers()
  })

  BddTest().when('the component is rendered with default props', () => {
    beforeEach(async () => {
      await mountInstitutionsTable()
    })

    BddTest().then('it should pass institutions data to the table', () => {
      expect(getTable().props('rows')).toStrictEqual(mockInstitutions)
    })

    BddTest().then('it should render columns for name and uai', () => {
      const columns = getColumns()
      expect(columns).toHaveLength(2)
      expect(columns[0]?.key).toBe('name')
      expect(columns[1]?.key).toBe('uai')
    })

    BddTest().then('it should set correct column widths', () => {
      const columns = getColumns()
      expect(columns[0]?.width).toBe('75%')
      expect(columns[1]?.width).toBe('25%')
    })

    BddTest().then('it should use id as row key', () => {
      expect(getTable().props('rowKey')).toBe('id')
    })

    BddTest().then('it should render InstitutionName for each institution', () => {
      expect(getInstitutionNames()).toHaveLength(mockInstitutions.length)

      getInstitutionNames().forEach((nameComponent, index) => {
        expect(nameComponent.props('id')).toBe(mockInstitutions[index]?.id)
        expect(nameComponent.props('name')).toBe(mockInstitutions[index]?.name)
      })
    })

    BddTest().then('it should pass undefined baseRouteName to InstitutionName by default', () => {
      getInstitutionNames().forEach((nameComponent) => {
        expect(nameComponent.props('baseRouteName')).toBeUndefined()
      })
    })
  })

  BddTest().when('the component receives a base route name', () => {
    beforeEach(async () => {
      await mountInstitutionsTable({ baseRouteName: 'institution-details' })
    })

    BddTest().then('it should pass baseRouteName to all InstitutionName components', () => {
      getInstitutionNames().forEach((nameComponent) => {
        expect(nameComponent.props('baseRouteName')).toBe('institution-details')
      })
    })
  })

  BddTest().when('the query fails', () => {
    beforeEach(async () => {
      server.use(findAllInstitutionsErrorHandler)
      await mountInstitutionsTable()
    })

    BddTest().then('it should pass error to QuerySuspense', async () => {
      await vi.waitFor(() => {
        expect(getQuerySuspense().props('error')).toBeTruthy()
      })
    })
  })

  BddTest().when('the table renders uai cells', () => {
    beforeEach(async () => {
      await mountInstitutionsTable()
    })

    BddTest().then('it should display uai value with correct styling', () => {
      const uaiCells = wrapper.findAll('[data-testid="institutions-table-uai-cell"]')

      expect(uaiCells).toHaveLength(mockInstitutions.length)
      uaiCells.forEach((cell, index) => {
        expect(cell.text()).toBe(mockInstitutions[index]?.uai)
        expect(cell.classes()).toContain('b2-regular')
      })
    })
  })

  BddTest().when('the component is rendered on mobile', () => {
    beforeEach(async () => {
      await mountInstitutionsTable({}, true)
    })

    BddTest().then('it should render one card per institution', () => {
      expect(getCards()).toHaveLength(mockInstitutions.length)
    })

    BddTest().then('it should render the cards container', () => {
      expect(wrapper.find('[data-testid="institutions-cards-container"]').exists()).toBe(true)
    })

    BddTest().then('it should not render the table', () => {
      expect(getTable().exists()).toBe(false)
    })

    BddTest().then('it should pass the institution id to each card', () => {
      getCards().forEach((card, index) => {
        expect(card.attributes('data-institution-id')).toBe(mockInstitutions[index]?.id)
      })
    })

    BddTest().then('it should render InstitutionName for each card', () => {
      expect(getInstitutionNames()).toHaveLength(mockInstitutions.length)

      getInstitutionNames().forEach((nameComponent, index) => {
        expect(nameComponent.props('id')).toBe(mockInstitutions[index]?.id)
        expect(nameComponent.props('name')).toBe(mockInstitutions[index]?.name)
      })
    })

    BddTest().then('it should display uai values with the correct styling', () => {
      const uaiCells = wrapper.findAll('[data-testid="institutions-table-uai-cell"]')

      expect(uaiCells).toHaveLength(mockInstitutions.length)

      uaiCells.forEach((cell, index) => {
        expect(cell.text()).toBe(mockInstitutions[index]?.uai)
        expect(cell.classes()).toContain('b2-regular')
      })
    })
  })

  BddTest().when('the component is rendered on mobile with a base route name', () => {
    beforeEach(async () => {
      await mountInstitutionsTable({ baseRouteName: 'institution-details' }, true)
    })

    BddTest().then('it should pass baseRouteName to all InstitutionName components', () => {
      getInstitutionNames().forEach((nameComponent) => {
        expect(nameComponent.props('baseRouteName')).toBe('institution-details')
      })
    })
  })
})
