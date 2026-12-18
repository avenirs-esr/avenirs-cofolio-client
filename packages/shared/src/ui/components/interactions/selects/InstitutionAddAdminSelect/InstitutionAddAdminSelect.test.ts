import type { VueWrapper } from '@vue/test-utils'
import { createMockedAffiliations } from '#shared/__mocks__/fixtures/affiliations.fixtures'
import { getAffiliationsErrorHandler } from '#shared/__mocks__/msw/handlers/affiliations.handlers'
import { server } from '#shared/__mocks__/msw/server'
import { mountComponent } from '#shared/test-utils/unit/mount-component'
import { PendingAdminStatus } from '#shared/ui/components/containers/InstitutionAdminsContainer/InstitutionAdminsContainer.types'
import InstitutionAddAdminSelect from '#shared/ui/components/interactions/selects/InstitutionAddAdminSelect/InstitutionAddAdminSelect.vue'
import { AvSelect } from '@avenirs-esr/avenirs-dsav'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'

const user = createMockedAffiliations()[0]
const pendingAdmin = {
  externalUserId: user.id,
  firstName: user.firstName,
  lastName: user.lastName,
  email: user.email,
  status: PendingAdminStatus.ADD,
}

BddTest().given('an institution admin select', () => {
  let wrapper: VueWrapper<InstanceType<typeof InstitutionAddAdminSelect>>

  beforeEach(() => {
    vi.stubGlobal('ResizeObserver', class {
      observe () {}
      unobserve () {}
      disconnect () {}
    })
  })

  const mountSelect = async () => {
    wrapper = mountComponent(InstitutionAddAdminSelect, {
      props: { institutionId: 'institution-1', currentAdminsIds: [] },
      attachTo: document.body,
    })

    await vi.waitFor(() => {
      expect(wrapper.getComponent(AvSelect).props('options')).toHaveLength(12)
    })
  }

  afterEach(() => {
    wrapper?.unmount()
    server.resetHandlers()
    vi.unstubAllGlobals()
  })

  BddTest().when('the affiliations load', () => {
    beforeEach(mountSelect)

    BddTest().then('it displays only staff from the selected institution', async () => {
      expect(wrapper.getComponent(AvSelect).props('options')?.[0]).toEqual(expect.objectContaining({
        value: user.id,
        label: `${user.firstName} ${user.lastName} - ${user.email}`,
        disabled: false,
      }))

      await wrapper.setProps({ institutionId: 'institution-2' })

      await vi.waitFor(() => {
        expect(wrapper.getComponent(AvSelect).props('options')).toEqual([expect.objectContaining({
          value: 'user-31',
          label: 'Prénom 31 Nom 31 - user-31@example.com',
          disabled: false,
        })])
      })
    })
  })

  BddTest().when('the options list is scrolled near its end', () => {
    beforeEach(mountSelect)

    BddTest().then('it loads the next affiliations page', async () => {
      await wrapper.get('[data-testid="institution-add-admin-select"]').trigger('click')

      const list = wrapper.get('.select-collapse-options-list')

      Object.defineProperties(list.element, {
        clientHeight: { value: 100 },
        scrollHeight: { value: 200 },
        scrollTop: { value: 90, writable: true },
      })

      await list.trigger('scroll')

      await vi.waitFor(() => {
        expect(wrapper.getComponent(AvSelect).props('options')).toHaveLength(24)
      })

      await list.trigger('scroll')

      await vi.waitFor(() => {
        expect(wrapper.getComponent(AvSelect).props('options')).toHaveLength(30)
      })

      const values = wrapper.getComponent(AvSelect).props('options')?.map(option => 'value' in option ? option.value : undefined)
      expect(values).not.toContain('user-30')
      expect(values).not.toContain('user-31')
    })
  })

  BddTest().when('the selected institution is institution 0', () => {
    beforeEach(async () => {
      wrapper = mountComponent(InstitutionAddAdminSelect, {
        props: { institutionId: 'institution-0', currentAdminsIds: [] },
        attachTo: document.body,
      })

      await vi.waitFor(() => {
        expect(wrapper.getComponent(AvSelect).props('options')).toHaveLength(12)
      })
    })

    BddTest().then('it displays staff and loads more on scroll', async () => {
      expect(wrapper.getComponent(AvSelect).props('options')?.[0]).toEqual(expect.objectContaining({
        value: 'user-0',
        label: 'Prénom 0 Nom 0 - user-0@example.com',
        disabled: false,
      }))

      await wrapper.get('[data-testid="institution-add-admin-select"]').trigger('click')

      const list = wrapper.get('.select-collapse-options-list')

      Object.defineProperties(list.element, {
        clientHeight: { value: 100 },
        scrollHeight: { value: 200 },
        scrollTop: { value: 90 },
      })

      await list.trigger('scroll')

      await vi.waitFor(() => {
        expect(wrapper.getComponent(AvSelect).props('options')).toHaveLength(24)
      })
    })
  })

  BddTest().when('an admin is selected', () => {
    beforeEach(mountSelect)

    BddTest().then('it synchronizes the selected user with the container model', () => {
      wrapper.getComponent(AvSelect).vm.$emit('update:modelValue', [{
        value: user.id,
        label: `${user.firstName} ${user.lastName} - ${user.email}`,
      }])
      expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[pendingAdmin]])
    })
  })

  BddTest().when('a user is already an administrator', () => {
    beforeEach(mountSelect)

    BddTest().then('it disables that user in the select', async () => {
      await wrapper.setProps({ currentAdminsIds: [user.id] })

      expect(wrapper.getComponent(AvSelect).props('options')?.[0]).toEqual(expect.objectContaining({
        value: user.id,
        disabled: true,
        disabledTooltip: expect.any(String),
      }))
    })
  })

  BddTest().when('the container changes its selected admins', () => {
    beforeEach(mountSelect)

    BddTest().then('it updates the selected options without emitting a new model', async () => {
      await wrapper.setProps({ modelValue: [pendingAdmin] })

      expect(wrapper.getComponent(AvSelect).props('modelValue')).toEqual([{
        value: user.id,
        label: `${user.firstName} ${user.lastName} - ${user.email}`,
      }])

      await wrapper.setProps({ modelValue: [] })

      expect(wrapper.getComponent(AvSelect).props('modelValue')).toEqual([])
      expect(wrapper.emitted('update:modelValue')).toBeUndefined()
    })

    BddTest().then('it preserves selected administrators not present in the loaded page', async () => {
      const other = { ...pendingAdmin, externalUserId: 'not-loaded' }

      await wrapper.setProps({ modelValue: [other] })

      wrapper.getComponent(AvSelect).vm.$emit('update:modelValue', [
        { value: other.externalUserId, label: `${other.firstName} ${other.lastName}` },
        { value: user.id, label: `${user.firstName} ${user.lastName}` },
      ])
      expect(wrapper.emitted('update:modelValue')?.at(-1)).toEqual([[other, pendingAdmin]])
    })
  })

  BddTest().when('the affiliations request fails', () => {
    BddTest().then('it forwards the error to the select', async () => {
      server.use(getAffiliationsErrorHandler)

      wrapper = mountComponent(InstitutionAddAdminSelect, { props: { institutionId: 'institution-1', currentAdminsIds: [] } })

      await vi.waitFor(() => {
        expect(wrapper.getComponent(AvSelect).props('errorMessage')).toBeTruthy()
      })
    })
  })
})
