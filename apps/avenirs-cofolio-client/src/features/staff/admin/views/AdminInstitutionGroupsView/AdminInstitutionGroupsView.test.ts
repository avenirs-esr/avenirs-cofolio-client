import type { VueWrapper } from '@vue/test-utils'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import {
  Entity,
  FilterEntityStub,
  PageTitleStub,
} from '@avenirs-esr/shared'
import { EGroupType } from '@avenirs-esr/shared/api/avenir-esr'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import { nextTick } from 'vue'
import { GroupsListStub } from '@/features/staff/admin/components/dataDisplay/GroupsList/GroupsList.stub'
import AdminInstitutionGroupsView from '@/features/staff/admin/views/AdminInstitutionGroupsView/AdminInstitutionGroupsView.vue'
import { GroupTypeMultiselectStub } from '@/features/staff/admin/views/AdminInstitutionGroupsView/components/selects/GroupTypeMultiselect/GroupTypeMultiselect.stub'

BddTest().given('an admin institution groups view', () => {
  let wrapper: VueWrapper<InstanceType<typeof AdminInstitutionGroupsView>>

  const stubs = {
    PageTitle: PageTitleStub,
    FilterEntity: FilterEntityStub,
    GroupsList: GroupsListStub,
    GroupTypeMultiselect: GroupTypeMultiselectStub,
  }

  const mountView = () => {
    wrapper = mount(AdminInstitutionGroupsView, { global: { stubs } })
  }

  const getPageTitle = () => wrapper.findComponent(PageTitleStub)
  const getFilterEntity = () => wrapper.findComponent(FilterEntityStub)
  const getGroupsList = () => wrapper.findComponent(GroupsListStub)
  const getGroupTypeMultiselect = () => wrapper.findComponent(GroupTypeMultiselectStub)

  const searchEntity = (keyword: string) => getFilterEntity().vm.$emit('update:search', keyword)
  const selectGroupTypes = (types: EGroupType[]) => getGroupTypeMultiselect().vm.$emit('update:modelValue', types)

  BddTest().when('the view is mounted', () => {
    beforeEach(() => {
      mountView()
    })

    BddTest().then('the page title is rendered', () => {
      expect(getPageTitle().exists()).toBe(true)
      expect(getPageTitle().props('title')).toBe('Groupes de l\'établissement')
    })

    BddTest().then('the filter entity is rendered with the correct configuration', () => {
      expect(getFilterEntity().exists()).toBe(true)
      expect(getFilterEntity().props('entity')).toBe(Entity.INSTITUTION_GROUP)
      expect(getFilterEntity().props('withSearch')).toBe(true)
      expect(getFilterEntity().props('search')).toBe(undefined)
    })

    BddTest().then('the groups list is rendered without filters', () => {
      expect(getGroupsList().exists()).toBe(true)
      expect(getGroupsList().props('keyword')).toBe(undefined)
      expect(getGroupsList().props('types')).toEqual([])
    })

    BddTest().then('the group type multiselect is rendered', () => {
      expect(getGroupTypeMultiselect().exists()).toBe(true)
    })

    BddTest().and('the user enters a search term', () => {
      const keyword = 'Test Group'

      beforeEach(async () => {
        searchEntity(keyword)
        await nextTick()
      })

      BddTest().then('the filter entity receives the search term', () => {
        expect(getFilterEntity().props('search')).toBe(keyword)
      })

      BddTest().then('the groups list receives the keyword', () => {
        expect(getGroupsList().props('keyword')).toBe(keyword)
      })
    })

    BddTest().and('the user selects some group types', () => {
      const selectedTypes: EGroupType[] = [EGroupType.PROGRAM, EGroupType.STUDENT_GROUP]

      beforeEach(async () => {
        selectGroupTypes(selectedTypes)
        await nextTick()
      })

      BddTest().then('the group type multiselect receives the selected types', () => {
        expect(getGroupTypeMultiselect().props('modelValue')).toEqual(selectedTypes)
      })

      BddTest().then('the groups list receives the selected types', () => {
        expect(getGroupsList().props('types')).toEqual(selectedTypes)
      })
    })

    BddTest().and('the user resets the filters', () => {
      const selectedTypes: EGroupType[] = [EGroupType.PROGRAM, EGroupType.STUDENT_GROUP]

      beforeEach(async () => {
        selectGroupTypes(selectedTypes)
        await nextTick()

        getFilterEntity().vm.$emit('resetFilters')
        await nextTick()
      })

      BddTest().then('the selected group types are reset', () => {
        expect(getGroupTypeMultiselect().props('modelValue')).toEqual([])
      })

      BddTest().then('the groups list receives an empty list of types', () => {
        expect(getGroupsList().props('types')).toEqual([])
      })
    })
  })
})
