import type { VueWrapper } from '@vue/test-utils'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { PageTitleStub } from '@avenirs-esr/shared'
import { EUserCategory } from '@avenirs-esr/shared/api/avenir-esr'
import { mount } from '@vue/test-utils'
import { beforeEach, expect } from 'vitest'
import { nextTick } from 'vue'
import { UsersListStub } from '@/features/staff/admin/components/dataDisplay/UsersList/UsersList.stub'
import AdminInstitutionUsersView from '@/features/staff/admin/views/AdminInstitutionUsersView/AdminInstitutionUsersView.vue'
import { InstitutionGroupsMultiselectStub } from '@/features/staff/admin/views/AdminInstitutionUsersView/components/selects/InstitutionGroupsMultiselect/InstitutionGroupsMultiselect.stub'
import { UserCategoriesMultiselectStub } from '@/features/staff/admin/views/AdminInstitutionUsersView/components/selects/UserCategoriesMultiselect/UserCategoriesMultiselect.stub'

BddTest().given('an admin institution users view', () => {
  let wrapper: VueWrapper<InstanceType<typeof AdminInstitutionUsersView>>

  const stubs = {
    PageTitle: PageTitleStub,
    UsersList: UsersListStub,
    InstitutionGroupsMultiselect: InstitutionGroupsMultiselectStub,
    UserCategoriesMultiselect: UserCategoriesMultiselectStub,
  }

  const mountView = () => {
    wrapper = mount(AdminInstitutionUsersView, { global: { stubs } })
  }

  const getPageTitle = () => wrapper.findComponent(PageTitleStub)
  const getUsersList = () => wrapper.findComponent(UsersListStub)
  const getInstitutionGroupsMultiselect = () => wrapper.findComponent(InstitutionGroupsMultiselectStub)
  const selectGroups = (groups: string[]) => getInstitutionGroupsMultiselect().vm.$emit('update:modelValue', groups)
  const getUserCategoriesMultiselect = () => wrapper.findComponent(UserCategoriesMultiselectStub)
  const selectCategories = (categories: EUserCategory[]) =>
    getUserCategoriesMultiselect().vm.$emit('update:modelValue', categories)

  BddTest().when('the view is mounted', () => {
    beforeEach(() => {
      mountView()
    })

    BddTest().then('the page title is rendered', () => {
      expect(getPageTitle().exists()).toBe(true)
      expect(getPageTitle().props('title')).toBe('Utilisateurs de l\'établissement')
    })

    BddTest().then('the users list is rendered without filters', () => {
      expect(getUsersList().exists()).toBe(true)
      expect(getUsersList().props('groupIds')).toEqual([])
      expect(getUsersList().props('categories')).toEqual([])
    })

    BddTest().then('the institution groups multiselect is rendered', () => {
      expect(getInstitutionGroupsMultiselect().exists()).toBe(true)
    })

    BddTest().then('the user categories multiselect is rendered', () => {
      expect(getUserCategoriesMultiselect().exists()).toBe(true)
    })

    BddTest().and('the user selects institution groups', () => {
      const selectedGroups = ['group1', 'group2']

      beforeEach(async () => {
        selectGroups(selectedGroups)
        await nextTick()
      })

      BddTest().then('the users list receives the selected groups', () => {
        expect(getUsersList().props('groupIds')).toEqual(selectedGroups)
      })
    })

    BddTest().and('the user selects categories', () => {
      const selectedCategories = [EUserCategory.STAFF, EUserCategory.STUDENT]

      beforeEach(async () => {
        selectCategories(selectedCategories)
        await nextTick()
      })

      BddTest().then('the users list receives the selected categories', () => {
        expect(getUsersList().props('categories')).toEqual(selectedCategories)
      })
    })

    BddTest().and('the user selects both groups and categories', () => {
      const selectedGroups = ['group1', 'group2']
      const selectedCategories = [EUserCategory.STAFF]

      beforeEach(async () => {
        selectGroups(selectedGroups)
        selectCategories(selectedCategories)
        await nextTick()
      })

      BddTest().then('the users list receives both filters', () => {
        expect(getUsersList().props('groupIds')).toEqual(selectedGroups)
        expect(getUsersList().props('categories')).toEqual(selectedCategories)
      })
    })

    BddTest().and('the user resets the filters', () => {
      const selectedGroups = ['group1', 'group2']
      const selectedCategories = [EUserCategory.STAFF]

      beforeEach(async () => {
        selectGroups(selectedGroups)
        selectCategories(selectedCategories)
        await nextTick()

        getUsersList().vm.$emit('resetFilters')
        await nextTick()
      })

      BddTest().then('the users list receives empty filters', () => {
        expect(getUsersList().props('groupIds')).toEqual([])
        expect(getUsersList().props('categories')).toEqual([])
      })

      BddTest().then('the institution groups multiselect is reset', () => {
        expect(getInstitutionGroupsMultiselect().props('modelValue')).toEqual([])
      })

      BddTest().then('the user categories multiselect is reset', () => {
        expect(getUserCategoriesMultiselect().props('modelValue')).toEqual([])
      })
    })
  })
})
