import type { VueWrapper } from '@vue/test-utils'
import type { AddActivityResourceFileFormData } from '@/features/staff/activities/types/forms.types'
import { AvFileUploadStub, BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { createFormFieldTestWrapper } from '@avenirs-esr/shared/test-utils/unit'
import { mount } from '@vue/test-utils'
import { beforeEach, expect, vi } from 'vitest'
import { ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES } from '@/features/staff/activities/config'
import AddActivityResourceFilesUploadFormField from '@/features/staff/activities/views/EditNationalActivityView/components/AddActivityResourceModal/components/AddActivityResourceFilesUploadFormField/AddActivityResourceFilesUploadFormField.vue'

const ACCEPT_TYPE_ERROR_MESSAGE = 'Le fichier ne respecte pas le format attendu.'
const FILE_FORMAT_LABEL = 'Format\u00A0:'
const FILE_FORMAT_VALUE = 'PDF, DOC, DOCX, ODT, JPG, PNG'
const FILE_SIZE_ERROR_MESSAGE = 'La taille du fichier dépasse la limite autorisée.'
const FILE_SIZE_LABEL = 'Poids\u00A0:'
const FILE_SIZE_VALUE = '10 Mo max'
const FILE_UPLOAD_DESCRIPTION = 'ou glisser et déposer ici'
const FILE_UPLOAD_TITLE = 'Ajouter un fichier'

const TestWrapper = createFormFieldTestWrapper<AddActivityResourceFileFormData, 'files'>({
  formFieldComponent: AddActivityResourceFilesUploadFormField,
  fieldName: 'files',
  defaultValue: [],
})

BddTest().given('an AddActivityResourceFileUploadFormField component', () => {
  let wrapper: VueWrapper<InstanceType<typeof TestWrapper>>

  const stubs = {
    AvFileUpload: AvFileUploadStub,
  }

  const mountWith = () => {
    vi.clearAllMocks()
    wrapper = mount(TestWrapper, { global: { stubs } })
  }

  const getFileUpload = () => wrapper.findComponent(AvFileUploadStub)

  const getFileUploadFormats = () => wrapper.find('[data-testid="add-activity-resource-file-upload-formats"]')

  const expectFileUploadModelValue = (expectedValue: File[] | null) => {
    expect(getFileUpload().props('modelValue')).toStrictEqual(expectedValue)
  }

  const expectFileUploadError = (expectedError: string) => {
    expect(getFileUpload().props('error')).toBe(expectedError)
  }

  const expectFileUploadFormat = () => {
    const expectedFormat = [
      `${FILE_FORMAT_LABEL} ${FILE_FORMAT_VALUE}`,
      `${FILE_SIZE_LABEL} ${FILE_SIZE_VALUE}`,
    ].join(' • ')

    expect(getFileUploadFormats().text()).toBe(expectedFormat)
  }

  const getRenameInputsProps = () =>
    getFileUpload().props('filePillRenameInputsProps') as Array<{ errorMessage?: string }>

  const pdfA = new File(['pdfA'], 'rapport.pdf', { type: 'application/pdf' })
  const pdfB = new File(['pdfB'], 'rapports.pdf', { type: 'application/pdf' })

  const invalidFile = new File(['x'], 'malware.exe', { type: 'application/x-msdownload' })

  beforeEach(() => {
    mountWith()
  })

  BddTest().when('the component is mounted', () => {
    BddTest().then('it should render the AvFileUpload', () => {
      expect(getFileUpload().exists()).toBe(true)
    })

    BddTest().then('it should have a null initial model value', () => {
      expectFileUploadModelValue([])
    })

    BddTest().then('it should enable multiple selection', () => {
      expect(getFileUpload().props('enableMultiple')).toBe(true)
    })

    BddTest().then('it should pass the accepted file types', () => {
      expect(getFileUpload().props('accept')).toEqual([
        ...ACTIVITY_RESOURCE_ACCEPTED_FILE_TYPES,
      ])
    })

    BddTest().then('it should pass the localized title', () => {
      expect(getFileUpload().props('title')).toBe(FILE_UPLOAD_TITLE)
    })

    BddTest().then('it should pass the localized description', () => {
      expect(getFileUpload().props('description')).toBe(FILE_UPLOAD_DESCRIPTION)
    })

    BddTest().then('it should render the file format and size information', () => {
      expectFileUploadFormat()
    })
  })

  BddTest().when('the user selects several files via the change event', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfA, pdfB])
    })

    BddTest().then('it should update the field value with all selected files', async () => {
      await vi.waitFor(() => {
        expectFileUploadModelValue([pdfA, pdfB])
      })
    })
  })

  BddTest().when('the user selects a file via the change event', () => {
    const pdfFile = new File(['content'], 'document.pdf', {
      type: 'application/pdf',
    })

    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfFile])
    })

    BddTest().then('it should update the field value with the selected file', async () => {
      await vi.waitFor(() => {
        expectFileUploadModelValue([pdfFile])
      })
    })
  })

  BddTest().when('the change event is fired with an empty file list', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [])
    })

    BddTest().then('it should keep the field value null', () => {
      expectFileUploadModelValue([])
    })
  })

  BddTest().when('a file is rejected because of its type', () => {
    BddTest().then('it should display an accepted type error', async () => {
      await getFileUpload().vm.$emit('acceptTypeError')

      expectFileUploadError(ACCEPT_TYPE_ERROR_MESSAGE)
    })
  })

  BddTest().when('a file is rejected because of its size', () => {
    BddTest().then('it should display a size error', async () => {
      await getFileUpload().vm.$emit('fileSizeError')

      expectFileUploadError(FILE_SIZE_ERROR_MESSAGE)
    })
  })

  BddTest().when('several files were selected and one is removed via update:modelValue', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfA, pdfB])
      await vi.waitFor(() => {
        expectFileUploadModelValue([pdfA, pdfB])
      })
      await getFileUpload().vm.$emit('update:modelValue', [pdfA])
    })

    BddTest().then('it should keep only the remaining files', async () => {
      await vi.waitFor(() => {
        expectFileUploadModelValue([pdfA])
      })
    })
  })

  BddTest().when('a file was selected and then removed via update:modelValue', () => {
    const pdfFile = new File(['content'], 'document.pdf', {
      type: 'application/pdf',
    })

    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfFile])

      await vi.waitFor(() => {
        expectFileUploadModelValue([pdfFile])
      })

      await getFileUpload().vm.$emit('update:modelValue', null)
    })

    BddTest().then('it should clear the field value', async () => {
      await vi.waitFor(() => {
        expectFileUploadModelValue([])
      })
    })
  })

  BddTest().when('all files are removed via update:modelValue null', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfA, pdfB])
      await vi.waitFor(() => {
        expectFileUploadModelValue([pdfA, pdfB])
      })
      await getFileUpload().vm.$emit('update:modelValue', null)
    })

    BddTest().then('it should clear the field value', async () => {
      await vi.waitFor(() => {
        expectFileUploadModelValue([])
      })
    })
  })

  BddTest().when('a file is renamed via update:pendingFileNames', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfA])
      await vi.waitFor(() => {
        expectFileUploadModelValue([pdfA])
      })
      await getFileUpload().vm.$emit('update:pendingFileNames', ['renamed.pdf'])
    })

    BddTest().then('it should rename the file in the field value', async () => {
      await vi.waitFor(() => {
        expect(getFileUpload().props('modelValue')![0].name).toBe('renamed.pdf')
      })
    })
  })

  BddTest().when('a valid file keeps a non-empty name', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfA])
    })

    BddTest().then('it should expose no rename error at that index', async () => {
      await vi.waitFor(() => {
        expect(getRenameInputsProps()[0].errorMessage).toBeUndefined()
      })
    })
  })

  BddTest().when('a file name is emptied during rename', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfA])
      await getFileUpload().vm.$emit('update:pendingFileNames', [''])
    })

    BddTest().then('it should expose a required error at that index', async () => {
      await vi.waitFor(() => {
        expect(getRenameInputsProps()[0].errorMessage).toBeTruthy()
      })
    })
  })

  BddTest().when('an invalid file is present', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [invalidFile])
    })

    BddTest().then('it should expose the file validation error at that index', async () => {
      await vi.waitFor(() => {
        expect(getRenameInputsProps()[0].errorMessage).toBeTruthy()
      })
    })
  })

  BddTest().when('a valid and an invalid file are selected', () => {
    beforeEach(async () => {
      await getFileUpload().vm.$emit('change', [pdfA, invalidFile])
    })

    BddTest().then('it should flag only the invalid file by index', async () => {
      await vi.waitFor(() => {
        const inputs = getRenameInputsProps()
        expect(inputs[0].errorMessage).toBeUndefined()
        expect(inputs[1].errorMessage).toBeTruthy()
      })
    })
  })
})
