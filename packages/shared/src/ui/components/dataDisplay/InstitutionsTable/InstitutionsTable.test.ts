import type { VueWrapper } from '@vue/test-utils'
import { generateInstitutionDTOs, MOCKED_INSTITUTIONS_TOTAL_ELEMENTS } from '#shared/__mocks__/fixtures/institutions.fixtures'
import { findAllInstitutionsErrorHandler, institutionsHandlers } from '#shared/__mocks__/msw/handlers/institutions.handlers'
import { server } from '#shared/__mocks__/msw/server'
import { mountComponent } from '#shared/test-utils/unit/mount-component'
import { InstitutionNameStub } from '#shared/ui/components/base/InstitutionName/InstitutionName.stub'
import { QuerySuspenseStub } from '#shared/ui/components/containers/QuerySuspense/QuerySuspense.stub'
import InstitutionsTable from '#shared/ui/components/dataDisplay/InstitutionsTable/InstitutionsTable.vue'
import { AvTableStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'

const mockInstitutions = generateInstitutionDTOs(MOCKED_INSTITUTIONS_TOTAL_ELEMENTS)

BddTest().given('an InstitutionsTable component', () => {
  let wrapper: VueWrapper<InstanceType<typeof InstitutionsTable>>

  const stubs = {
    QuerySuspense: QuerySuspenseStub,
    AvTable: AvTableStub,
    InstitutionName: InstitutionNameStub,
  }

  const getQuerySuspense = () => wrapper.findComponent(QuerySuspenseStub)
  const getTable = () => wrapper.findComponent(AvTableStub)
  const getInstitutionNames = () => wrapper.findAllComponents(InstitutionNameStub)

  const mountInstitutionsTable = async (props: { isPrimary?: boolean, baseRouteName?: string } = {}) => {
    wrapper = mountComponent(InstitutionsTable, {
      props,
      global: { stubs },
    })

    await vi.waitFor(() => {
      expect(getTable().props('rows')).toHaveLength(mockInstitutions.length)
    })
  }

  beforeEach(() => {
    server.use(...institutionsHandlers)
  })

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
      const columns = getTable().props('columns') as Array<{ key: string, label: string, width?: string }>
      expect(columns).toHaveLength(2)
      expect(columns[0]?.key).toBe('name')
      expect(columns[1]?.key).toBe('uai')
    })

    BddTest().then('it should set correct column widths', () => {
      const columns = getTable().props('columns') as Array<{ key: string, label: string, width?: string }>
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

      try {
        await mountInstitutionsTable()
      }
      catch {
        // Error expected during mount
      }
    })

    BddTest().then('it should pass error to QuerySuspense', () => {
      expect(getQuerySuspense().props('error')).toBeTruthy()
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
})
