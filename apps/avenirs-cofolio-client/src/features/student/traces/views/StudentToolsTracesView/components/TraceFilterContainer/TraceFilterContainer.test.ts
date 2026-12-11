import type { AvSelectOption } from '@avenirs-esr/avenirs-dsav'
import type { VueWrapper } from '@vue/test-utils'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { Entity, FilterEntityStub } from '@avenirs-esr/shared'
import { TraceFilterFileTypesItem } from '@avenirs-esr/shared/api/avenir-esr'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { FileTypeMultiselectStub } from '@/common/components/interaction/selects/FileTypeMultiselect/FileTypeMultiselect.stub'
import { FileGlobalType } from '@/common/components/interaction/selects/FileTypeMultiselect/FileTypeMultiselect.types'
import { TraceType } from '@/features/student/traces/types/traces.types'
import TraceFilterContainer from '@/features/student/traces/views/StudentToolsTracesView/components/TraceFilterContainer/TraceFilterContainer.vue'

vi.mock('lodash-es', () => ({
  debounce: (fn: (...args: unknown[]) => void) => fn,
}))

interface TraceFilterContainerRefs {
  typesSelected: TraceFilterFileTypesItem[]
  fileGlobalTypesSelected: AvSelectOption[]
  fromDateSelected: string
  toDateSelected: string
  keyword: string
}

BddTest().given('a trace filter container', () => {
  let wrapper: VueWrapper<InstanceType<typeof TraceFilterContainer>>

  const stubs = {
    FilterEntity: FilterEntityStub,
    FileTypeMultiselect: FileTypeMultiselectStub,
  }

  const mountTraceFilterContainer = async (isAssociated = true) => {
    wrapper = mountComponent(TraceFilterContainer, {
      props: { isAssociated },
      global: { stubs },
    })

    await flushPromises()
  }

  const getFilterEntity = () => wrapper.findComponent(FilterEntityStub)
  const getFileTypeMultiselect = () => wrapper.findComponent(FileTypeMultiselectStub)

  const getLastEmittedFilters = () => {
    const emitted = wrapper.emitted('update:filters')
    return emitted?.at(-1)?.[0]
  }

  const getComponentRefs = () => wrapper.vm as unknown as TraceFilterContainerRefs

  const setSearch = async (keyword: string) => {
    getFilterEntity().vm.$emit('update:search', keyword)
    await flushPromises()
  }

  const setFromDate = async (date: string) => {
    getFilterEntity().vm.$emit('update:fromDate', date)
    await flushPromises()
  }

  const setToDate = async (date: string) => {
    getFilterEntity().vm.$emit('update:toDate', date)
    await flushPromises()
  }

  const setFileTypes = async (types: string[]) => {
    await getFileTypeMultiselect().find('select').setValue(types)
    await flushPromises()
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted with associated traces', () => {
    beforeEach(async () => {
      await mountTraceFilterContainer(true)
    })

    BddTest().then('it should configure FilterEntity with the associated entity', () => {
      const filterEntity = getFilterEntity()

      expect(filterEntity.exists()).toBe(true)
      expect(filterEntity.props('entity')).toBe(Entity.TRACE_ASSOCIATED)
      expect(filterEntity.props('withSearch')).toBe(true)
    })

    BddTest().then('it should enable the period filter', () => {
      expect(getFilterEntity().props('withPeriod')).toBe(true)
    })

    BddTest().then('it should enable the sort filter', () => {
      expect(getFilterEntity().props('withSort')).toBe(true)
    })

    BddTest().then('it should render the file type multiselect', () => {
      expect(getFileTypeMultiselect().exists()).toBe(true)
    })

    BddTest().then('it should not emit filters on mount', () => {
      expect(wrapper.emitted('update:filters')).toBeUndefined()
    })
  })

  BddTest().when('the component is mounted with unassociated traces', () => {
    beforeEach(async () => {
      await mountTraceFilterContainer(false)
    })

    BddTest().then('it should configure FilterEntity with the unassociated entity', () => {
      const filterEntity = getFilterEntity()

      expect(filterEntity.props('entity')).toBe(Entity.TRACE_UNASSOCIATED)
      expect(filterEntity.props('withSearch')).toBe(true)
    })
  })

  BddTest().when('a keyword is entered', () => {
    beforeEach(async () => {
      await mountTraceFilterContainer()
      await setSearch('example')
    })

    BddTest().then('it should emit the keyword filter', () => {
      expect(getLastEmittedFilters()).toEqual({
        fileTypes: [],
        fromDate: '',
        toDate: '',
        keyword: 'example',
        isLink: undefined,
      })
    })

    BddTest().then('it should update the keyword ref', () => {
      expect(getComponentRefs().keyword).toBe('example')
    })
  })

  BddTest().when('a start date is selected', () => {
    beforeEach(async () => {
      await mountTraceFilterContainer()
      await setFromDate('2025-10-10')
    })

    BddTest().then('it should emit the start date filter', () => {
      expect(getLastEmittedFilters()).toEqual({
        fileTypes: [],
        fromDate: '2025-10-10',
        toDate: '',
        keyword: '',
        isLink: undefined,
      })
    })

    BddTest().then('it should update the start date ref', () => {
      expect(getComponentRefs().fromDateSelected).toBe('2025-10-10')
    })
  })

  BddTest().when('an end date is selected', () => {
    beforeEach(async () => {
      await mountTraceFilterContainer()
      await setToDate('2026-10-10')
    })

    BddTest().then('it should emit the end date filter', () => {
      expect(getLastEmittedFilters()).toEqual({
        fileTypes: [],
        fromDate: '',
        toDate: '2026-10-10',
        keyword: '',
        isLink: undefined,
      })
    })

    BddTest().then('it should update the end date ref', () => {
      expect(getComponentRefs().toDateSelected).toBe('2026-10-10')
    })
  })

  BddTest().when('file types are selected', () => {
    beforeEach(async () => {
      await mountTraceFilterContainer()
      await setFileTypes([FileGlobalType.PDF])
    })

    BddTest().then('it should update the selected file types', () => {
      expect(getComponentRefs().typesSelected).toEqual([
        TraceFilterFileTypesItem.PDF,
      ])
    })

    BddTest().then('it should emit the corresponding file type filter', () => {
      expect(getLastEmittedFilters()).toEqual({
        fileTypes: [TraceFilterFileTypesItem.PDF],
        fromDate: '',
        toDate: '',
        keyword: '',
        isLink: undefined,
      })
    })
  })

  BddTest().when('a link and a file type are selected', () => {
    beforeEach(async () => {
      await mountTraceFilterContainer()
      await setFileTypes([TraceType.LINK, FileGlobalType.PDF])
    })

    BddTest().then('it should exclude links from the file types filter', () => {
      expect(getComponentRefs().typesSelected).toEqual([
        TraceFilterFileTypesItem.PDF,
      ])
    })

    BddTest().then('it should emit the link filter separately', () => {
      expect(getLastEmittedFilters()).toEqual({
        fileTypes: [TraceFilterFileTypesItem.PDF],
        fromDate: '',
        toDate: '',
        keyword: '',
        isLink: true,
      })
    })
  })

  BddTest().when('only links are selected', () => {
    beforeEach(async () => {
      await mountTraceFilterContainer()
      await setFileTypes([TraceType.LINK])
    })

    BddTest().then('it should emit an empty file types filter and enable the link filter', () => {
      expect(getLastEmittedFilters()).toEqual({
        fileTypes: [],
        fromDate: '',
        toDate: '',
        keyword: '',
        isLink: true,
      })
    })
  })

  BddTest().when('all filters are applied', () => {
    beforeEach(async () => {
      await mountTraceFilterContainer()

      await setSearch('example')
      await setFromDate('2025-10-10')
      await setToDate('2026-10-10')
      await setFileTypes([FileGlobalType.PDF])
    })

    BddTest().then('it should emit all filters together', () => {
      expect(getLastEmittedFilters()).toEqual({
        fileTypes: [TraceFilterFileTypesItem.PDF],
        fromDate: '2025-10-10',
        toDate: '2026-10-10',
        keyword: 'example',
        isLink: undefined,
      })
    })

    BddTest().and('the reset filters event is emitted by FilterEntity', () => {
      beforeEach(async () => {
        getFilterEntity().vm.$emit('resetFilters')
        await flushPromises()
      })

      BddTest().then('it should reset the selected global file types', () => {
        expect(getComponentRefs().fileGlobalTypesSelected).toEqual([])
      })

      BddTest().then('it should reset the derived file types', () => {
        expect(getComponentRefs().typesSelected).toEqual([])
      })

      BddTest().then('it should emit the filters without file types', () => {
        expect(getLastEmittedFilters()).toEqual({
          fileTypes: [],
          fromDate: '2025-10-10',
          toDate: '2026-10-10',
          keyword: 'example',
          isLink: undefined,
        })
      })
    })
  })
})
