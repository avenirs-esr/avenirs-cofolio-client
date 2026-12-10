import type { VueWrapper } from '@vue/test-utils'
import type { AddActivityResourceFileFormData } from '@/features/staff/activities/types/forms.types'
import { AvFileUploadStub, AvModalStub, AvSelectStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { InputStub } from '@avenirs-esr/shared'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { ActivityResourceType } from '@/features/staff/activities/types/resource.types'
import AddActivityResourceModal from '@/features/staff/activities/views/EditNationalActivityView/components/AddActivityResourceModal/AddActivityResourceModal.vue'

BddTest().given('an AddActivityResourceModal component', () => {
  let wrapper: VueWrapper<InstanceType<typeof AddActivityResourceModal>>

  const stubs = {
    AvModal: AvModalStub,
    AvSelect: AvSelectStub,
    Input: InputStub,
    AvFileUpload: AvFileUploadStub,
  }

  const getModal = () => wrapper.findComponent(AvModalStub) as VueWrapper<InstanceType<typeof AvModalStub>>
  const getSelect = () => wrapper.findComponent(AvSelectStub) as VueWrapper<InstanceType<typeof AvSelectStub>>
  const getFileUpload = () => wrapper.findComponent(AvFileUploadStub) as VueWrapper<InstanceType<typeof AvFileUploadStub>>
  const getInputByTestId = (testid: string) => {
    const inputs = wrapper.findAllComponents(InputStub) as VueWrapper<InstanceType<typeof InputStub>>[]
    return inputs.find(input => input.attributes('data-testid') === testid)
  }
  const getLinkInput = () => getInputByTestId('add-activity-resource-link-input')

  const pdfFile = new File(['content'], 'document.pdf', { type: 'application/pdf' })
  const pdfA = new File(['a'], 'a.pdf', { type: 'application/pdf' })
  const pdfB = new File(['b'], 'b.pdf', { type: 'application/pdf' })

  const fileAt = (payload: AddActivityResourceFileFormData, index: number) => payload.files[index] as File

  beforeEach(() => {
    vi.clearAllMocks()
    wrapper = mount(AddActivityResourceModal, {
      props: { opened: true },
      global: { stubs },
    })
  })

  BddTest().when('the modal is mounted with opened=true', () => {
    BddTest().then('it should render the AvModal', () => {
      expect(getModal().exists()).toBe(true)
    })

    BddTest().then('it should pass opened=true to AvModal', () => {
      expect(getModal().props('opened')).toBe(true)
    })

    BddTest().then('it should pass the localized close button label', () => {
      expect(getModal().props('closeButtonLabel')).toBe('Annuler')
    })

    BddTest().then('it should pass the localized confirm button label', () => {
      expect(getModal().props('confirmButtonLabel')).toBe('Ajouter')
    })

    BddTest().then('it should have the confirm button disabled initially', () => {
      expect(getModal().props('confirmButtonDisabled')).toBe(true)
    })

    BddTest().then('it should pass the confirm button disabled tooltip', () => {
      expect(getModal().props('confirmButtonDisabledTooltip')).toBe('Le formulaire n\'est pas valide')
    })

    BddTest().then('it should render the modal title', () => {
      expect(wrapper.text()).toContain('Ajouter un document ou un lien')
    })

    BddTest().then('it should render the type select', () => {
      expect(getSelect().exists()).toBe(true)
    })

    BddTest().then('it should render the file upload for the default FILE type', () => {
      expect(getFileUpload().exists()).toBe(true)
    })

    BddTest().then('it should not render the link input for the default FILE type', () => {
      expect(getLinkInput()).toBeUndefined()
    })
  })

  BddTest().when('mounted with opened=false', () => {
    beforeEach(() => {
      wrapper = mount(AddActivityResourceModal, {
        props: { opened: false },
        global: { stubs },
      })
    })

    BddTest().then('it should pass opened=false to AvModal', () => {
      expect(getModal().props('opened')).toBe(false)
    })
  })

  BddTest().when('the type is switched to LINK', () => {
    beforeEach(async () => {
      await getSelect().find('select').setValue(ActivityResourceType.LINK)
    })

    BddTest().then('it should render the link input', () => {
      expect(getLinkInput()).toBeDefined()
    })

    BddTest().then('it should not render the file upload', () => {
      expect(wrapper.findComponent(AvFileUploadStub).exists()).toBe(false)
    })
  })

  BddTest().when('the type is switched from LINK back to FILE', () => {
    beforeEach(async () => {
      await getSelect().find('select').setValue(ActivityResourceType.LINK)
      await getSelect().find('select').setValue(ActivityResourceType.FILE)
    })

    BddTest().then('it should render the file upload', () => {
      expect(wrapper.findComponent(AvFileUploadStub).exists()).toBe(true)
    })

    BddTest().then('it should not render the link input', () => {
      expect(getLinkInput()).toBeUndefined()
    })
  })

  BddTest().when('confirm is clicked and the prefilled name matches the file base name', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfFile])
      await vi.waitFor(() => expect(getModal().props('confirmButtonDisabled')).toBe(false))
      await getModal().vm.$emit('confirm')
    })

    BddTest().then('it should emit the original file unchanged', async () => {
      await vi.waitFor(() => expect(wrapper.emitted('added')).toBeTruthy())
      const payload = wrapper.emitted('added')![0][0] as AddActivityResourceFileFormData
      expect(payload.files).toHaveLength(1)
      expect(payload.files[0]).toBe(pdfFile)
      expect(fileAt(payload, 0).name).toBe('document.pdf')
    })
  })

  BddTest().when('confirm is clicked after selecting several files', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfA, pdfB])
      await vi.waitFor(() => expect(getModal().props('confirmButtonDisabled')).toBe(false))
      await getModal().vm.$emit('confirm')
    })

    BddTest().then('it should emit all files with their original names', async () => {
      await vi.waitFor(() => expect(wrapper.emitted('added')).toBeTruthy())
      const payload = wrapper.emitted('added')![0][0] as AddActivityResourceFileFormData
      expect(payload.files).toStrictEqual([pdfA, pdfB])
      expect(payload.files.map(file => (file as File).name)).toEqual(['a.pdf', 'b.pdf'])
    })
  })

  BddTest().when('the type is LINK and the link is invalid', () => {
    beforeEach(async () => {
      await getSelect().find('select').setValue(ActivityResourceType.LINK)
      await getLinkInput()?.find('input').setValue('not-a-valid-url')
    })

    BddTest().then('it should keep the confirm button disabled', async () => {
      await vi.waitFor(() => expect(getModal().props('confirmButtonDisabled')).toBe(true))
    })
  })

  BddTest().when('the confirm button is clicked with a valid LINK payload', () => {
    beforeEach(async () => {
      await getSelect().find('select').setValue(ActivityResourceType.LINK)
      await getLinkInput()?.find('input').setValue('https://example.com')
      await vi.waitFor(() => expect(getModal().props('confirmButtonDisabled')).toBe(false))
      await getModal().vm.$emit('confirm')
    })

    BddTest().then('it should emit added with the link payload', async () => {
      await vi.waitFor(() => expect(wrapper.emitted('added')).toBeTruthy())
      const payload = wrapper.emitted('added')![0][0]
      expect(payload).toMatchObject({
        resourceType: ActivityResourceType.LINK,
        link: 'https://example.com',
      })
    })

    BddTest().then('it should emit close', async () => {
      await vi.waitFor(() => expect(wrapper.emitted('close')).toBeTruthy())
    })
  })

  BddTest().when('the modal emits close', () => {
    beforeEach(async () => {
      await getModal().vm.$emit('close')
    })

    BddTest().then('it should re-emit the close event', () => {
      expect(wrapper.emitted('close')).toBeTruthy()
    })
  })

  BddTest().when('a file is renamed then confirmed', () => {
    const pdfFile = new File(['content'], 'document.pdf', { type: 'application/pdf' })

    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfFile])
      await vi.waitFor(() => expect(getModal().props('confirmButtonDisabled')).toBe(false))
      await getFileUpload().vm.$emit('update:pendingFileNames', ['nouveau-nom.pdf'])
      await getModal().vm.$emit('confirm')
    })

    BddTest().then('it should emit the renamed file', async () => {
      await vi.waitFor(() => expect(wrapper.emitted('added')).toBeTruthy())
      const payload = wrapper.emitted('added')![0][0] as AddActivityResourceFileFormData
      expect(payload.files[0].name).toBe('nouveau-nom.pdf')
    })
  })
})
