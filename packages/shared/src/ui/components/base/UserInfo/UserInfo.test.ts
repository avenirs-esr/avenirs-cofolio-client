import type { UserInfoType } from '#shared/ui/components/base/UserInfo/UserInfo.type'
import type { VueWrapper } from '@vue/test-utils'
import { mockImageBlob } from '#shared/__mocks__/fixtures/files.fixtures'
import UserInfo from '#shared/ui/components/base/UserInfo/UserInfo.vue'
import { AvIconStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { mountComponent } from '@avenirs-esr/shared/test-utils/unit'
import { flushPromises } from '@vue/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'

const mockObjectUrl = 'blob:http://localhost/profile-picture'
const mockCreateObjectURL = vi.fn(() => mockObjectUrl)
const mockRevokeObjectURL = vi.fn()

const OriginalURL = URL

class MockURL extends OriginalURL {
  static createObjectURL = mockCreateObjectURL
  static revokeObjectURL = mockRevokeObjectURL
}

BddTest().given('a user information component', () => {
  let wrapper: VueWrapper<InstanceType<typeof UserInfo>>

  const userWithoutPicture: UserInfoType = {
    id: 'user-1',
    firstName: 'ALICE',
    lastName: 'DUPONT',
    email: 'alice.dupont@example.com',
    profilePictureId: undefined,
  }

  const userWithPicture: UserInfoType = {
    ...userWithoutPicture,
    profilePictureId: 'TEST_ID',
  }

  const stubs = {
    AvIcon: AvIconStub,
  }

  const mountWith = async (user: UserInfoType = userWithoutPicture, hoverable = false) => {
    wrapper = mountComponent(UserInfo, {
      props: { user, hoverable },
      global: { stubs },
    })

    await flushPromises()
  }

  const getContainer = () => wrapper.find('[data-testid="user-info"]')
  const getName = () => wrapper.find('[data-testid="name"]')
  const getEmail = () => wrapper.find('[data-testid="email"]')
  const getProfilePicture = () => wrapper.find('[data-testid="profile-picture"]')
  const getDefaultAccountIcon = () => wrapper.find('[data-testid="default-account-icon"]')

  beforeEach(() => {
    vi.stubGlobal('URL', MockURL)
  })

  afterEach(() => {
    wrapper?.unmount()
    vi.unstubAllGlobals()
    vi.clearAllMocks()
  })

  BddTest().when('the component is mounted without a profile picture', () => {
    beforeEach(async () => {
      await mountWith()
    })

    BddTest().then('it should display the capitalized full name', () => {
      expect(getName().text()).toBe('Alice Dupont')
    })

    BddTest().then('it should display the email address', () => {
      expect(getEmail().text()).toBe('alice.dupont@example.com')
    })

    BddTest().then('it should expose the user id on the container', () => {
      expect(getContainer().attributes('data-user-id')).toBe(userWithoutPicture.id)
    })

    BddTest().then('it should display the default account icon', () => {
      expect(getDefaultAccountIcon().exists()).toBe(true)
    })

    BddTest().then('it should not display the profile picture', () => {
      expect(getProfilePicture().exists()).toBe(false)
    })
  })

  BddTest().when('the component is mounted with hoverable enabled', () => {
    beforeEach(async () => {
      await mountWith(userWithoutPicture, true)
    })

    BddTest().then('it should apply the link class to the name', () => {
      expect(getName().classes()).toContain('av-link')
    })
  })

  BddTest().when('the component is mounted with hoverable disabled', () => {
    beforeEach(async () => {
      await mountWith(userWithoutPicture, false)
    })

    BddTest().then('it should not apply the link class to the name', () => {
      expect(getName().classes()).not.toContain('av-link')
    })
  })

  BddTest().when('the component is mounted with a profile picture', () => {
    beforeEach(async () => {
      await mountWith(userWithPicture)
    })

    BddTest().then('it should display the profile picture', () => {
      expect(getProfilePicture().exists()).toBe(true)
      expect(getProfilePicture().attributes('src')).toBe(mockObjectUrl)
      expect(getProfilePicture().attributes('alt')).toBeTruthy()
    })

    BddTest().then('it should create an object URL from the image blob', () => {
      expect(mockCreateObjectURL).toHaveBeenCalledOnce()
      expect(mockCreateObjectURL).toHaveBeenCalledWith(mockImageBlob)
    })

    BddTest().then('it should not display the default account icon', () => {
      expect(getDefaultAccountIcon().exists()).toBe(false)
    })
  })

  BddTest().when('the profile picture fails to load', () => {
    beforeEach(async () => {
      await mountWith(userWithPicture)
      await getProfilePicture().trigger('error')
    })

    BddTest().then('it should display the default account icon', () => {
      expect(getDefaultAccountIcon().exists()).toBe(true)
    })

    BddTest().then('it should hide the profile picture', () => {
      expect(getProfilePicture().exists()).toBe(false)
    })
  })

  BddTest().when('the component is unmounted with a profile picture', () => {
    beforeEach(async () => {
      await mountWith(userWithPicture)
    })

    BddTest().then('it should revoke the object URL', () => {
      wrapper.unmount()

      expect(mockRevokeObjectURL).toHaveBeenCalledWith(mockObjectUrl)
    })
  })
})
