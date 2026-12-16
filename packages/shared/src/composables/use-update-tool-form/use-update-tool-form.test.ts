import type { UpdateToolFormData, UseUpdateToolFormOptions } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import { createMockedToolDTO } from '#shared/__mocks__/fixtures/tools.fixtures'
import {
  INTERNAL_ERROR_TOOL_ID,
  updateLocalToolErrorHandler,
  updateNationalToolErrorHandler
} from '#shared/__mocks__/msw/handlers/tools.handlers'
import { server } from '#shared/__mocks__/msw/server'
import {
  EToolType,
  getDeleteNationalToolBannerUrl,
  getUpdateLocalToolUrl,
  getUpdateNationalToolUrl,
  getUploadLocalToolBannerUrl,
  getUploadNationalToolBannerUrl
} from '#shared/api/avenir-esr'
import { useUpdateToolForm } from '#shared/composables/use-update-tool-form/use-update-tool-form'
import { mountComposable } from '#shared/test-utils/mount-composable'
import { ToolFormDataBannerAction } from '#shared/types/forms.types'
import { BddTest } from '@avenirs-esr/avenirs-dsav/test-utils'
import { afterEach, beforeEach, expect, vi } from 'vitest'
import { nextTick, ref } from 'vue'

const {
  mockAddErrorMessage,
  mockAddSuccessMessage,
  mockAddWarningMessage,
} = vi.hoisted(() => ({
  mockAddErrorMessage: vi.fn(),
  mockAddSuccessMessage: vi.fn(),
  mockAddWarningMessage: vi.fn(),
}))

vi.mock('#shared/stores/toaster/toaster', () => ({
  useToasterStore: () => ({
    addErrorMessage: mockAddErrorMessage,
    addSuccessMessage: mockAddSuccessMessage,
    addWarningMessage: mockAddWarningMessage,
  }),
}))

const FIELD_NAMES = ['name', 'bannerAction', 'description', 'url'] as const

const TOOL = createMockedToolDTO(0)
const TOOL_ID = TOOL.id

const REQUIRED_ERROR = 'Ce champ est requis.'
const SUCCESS_MESSAGE = 'L\'outil a été mis à jour.'
const UPDATE_ERROR_TITLE = 'Erreur lors de la mise à jour de l\'outil'
const PARTIAL_SUCCESS_TITLE = 'L\'outil a été mis à jour sans sa bannière'
const PARTIAL_SUCCESS_DESCRIPTION = 'La bannière n\'a pas pu être enregistrée.'

const VALID_VALUES: UpdateToolFormData = {
  name: '  Nouvel outil  ',
  bannerAction: ToolFormDataBannerAction.NONE,
  description: ' Une nouvelle description ',
  url: ' https://www.example.com ',
}

const BANNER = new File(['banner'], 'banner.png', { type: 'image/png' })

interface RecordedRequest {
  method: string
  pathname: string
  body?: unknown
}

const unmounts: Array<() => void> = []
let requests: RecordedRequest[] = []

afterEach(() => {
  unmounts.splice(0).forEach(unmount => unmount())
  server.events.removeAllListeners()
})

function mountUseUpdateToolForm (options: Partial<UseUpdateToolFormOptions> = {}) {
  const onToolUpdated = vi.fn()

  const { result, unmount } = mountComposable(() => {
    const updateToolForm = useUpdateToolForm({
      id: TOOL_ID,
      isNational: true,
      tool: TOOL,
      onToolUpdated,
      ...options,
    })

    FIELD_NAMES.forEach(name => updateToolForm.form.useField({ name }))

    return updateToolForm
  }, { useTanstack: true, useI18n: true })

  unmounts.push(unmount)

  return { ...result, onToolUpdated }
}

async function submit (
  { form, bannerFile }: Pick<ReturnType<typeof mountUseUpdateToolForm>, 'form' | 'bannerFile'>,
  values: UpdateToolFormData,
  file: File | null = null,
) {
  form.setFieldValue('name', values.name)
  form.setFieldValue('bannerAction', values.bannerAction)
  form.setFieldValue('description', values.description)
  form.setFieldValue('url', values.url)

  if (file) {
    bannerFile.value = file
  }

  await form.handleSubmit()
}

function findRequest (method: string, pathname: string) {
  return requests.find(request => request.method === method && request.pathname === pathname)
}

BddTest().given('a useUpdateToolForm composable', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    requests = []

    server.events.on('request:start', async ({ request }) => {
      const { pathname } = new URL(request.url)
      const isJson = request.headers.get('content-type')?.includes('application/json')

      requests.push({
        method: request.method,
        pathname,
        body: isJson
          ? await request.clone().json().catch(() => undefined)
          : undefined,
      })
    })
  })

  BddTest().when('the composable is mounted', () => {
    BddTest().then('it should initialize the form with the tool values', () => {
      const { form, isFormValid, isSubmitting } = mountUseUpdateToolForm()

      expect(form.state.values).toEqual({
        name: TOOL.name,
        bannerAction: ToolFormDataBannerAction.NONE,
        description: TOOL.description,
        url: TOOL.url,
      })

      expect(isFormValid.value).toBe(false)
      expect(isSubmitting.value).toBe(false)
    })
  })

  BddTest().when('a field is modified', () => {
    BddTest().then('it should consider the form as dirty and submittable', () => {
      const { form, isFormValid } = mountUseUpdateToolForm()

      form.setFieldValue('name', 'Nouvel outil')

      expect(isFormValid.value).toBe(true)
    })
  })

  BddTest().when('the form is submitted empty', () => {
    BddTest().then('it should flag every required field and not call the API', async () => {
      const { form, onToolUpdated } = mountUseUpdateToolForm()

      form.setFieldValue('name', '')
      form.setFieldValue('description', '')
      form.setFieldValue('url', '')

      await form.handleSubmit()

      expect(form.getFieldMeta('name')?.errors).toEqual([REQUIRED_ERROR])
      expect(form.getFieldMeta('description')?.errors).toEqual([REQUIRED_ERROR])
      expect(form.getFieldMeta('url')?.errors).toEqual([REQUIRED_ERROR])

      expect(requests).toEqual([])
      expect(onToolUpdated).not.toHaveBeenCalled()
    })
  })

  BddTest().when('a valid national tool without banner is submitted', () => {
    let mounted: ReturnType<typeof mountUseUpdateToolForm>

    beforeEach(async () => {
      mounted = mountUseUpdateToolForm()
      await submit(mounted, VALID_VALUES)
    })

    BddTest().then('it should update the national tool with trimmed values', () => {
      expect(findRequest('PUT', getUpdateNationalToolUrl(TOOL_ID))?.body).toEqual({
        name: 'Nouvel outil',
        description: 'Une nouvelle description',
        url: 'https://www.example.com',
      })

      expect(findRequest('PUT', getUpdateLocalToolUrl(TOOL_ID))).toBeUndefined()
    })

    BddTest().then('it should not upload any banner', () => {
      expect(requests.some(request => request.pathname.endsWith('/banner'))).toBe(false)
    })

    BddTest().then('it should notify the success and call onToolUpdated', () => {
      expect(mockAddSuccessMessage).toHaveBeenCalledWith(
        expect.objectContaining({ description: SUCCESS_MESSAGE }),
      )

      expect(mockAddWarningMessage).not.toHaveBeenCalled()
      expect(mockAddErrorMessage).not.toHaveBeenCalled()
      expect(mounted.onToolUpdated).toHaveBeenCalledOnce()
    })

    BddTest().then('it should reset the form with the updated values', () => {
      expect(mounted.form.state.values).toEqual({
        name: 'Nouvel outil',
        bannerAction: ToolFormDataBannerAction.NONE,
        description: 'Une nouvelle description',
        url: 'https://www.example.com',
      })

      expect(mounted.isFormValid.value).toBe(false)
    })
  })

  BddTest().when('a valid national tool with a banner is submitted', () => {
    let mounted: ReturnType<typeof mountUseUpdateToolForm>

    beforeEach(async () => {
      mounted = mountUseUpdateToolForm()
      await submit(mounted, { ...VALID_VALUES, bannerAction: ToolFormDataBannerAction.UPDATE }, BANNER)
    })

    BddTest().then('it should update the tool and upload its banner', () => {
      expect(findRequest('PUT', getUpdateNationalToolUrl(TOOL_ID))).toBeDefined()
      expect(findRequest('POST', getUploadNationalToolBannerUrl(TOOL_ID))).toBeDefined()
    })

    BddTest().then('it should notify the full success and call onToolUpdated', () => {
      expect(mockAddSuccessMessage).toHaveBeenCalledWith(
        expect.objectContaining({ description: SUCCESS_MESSAGE }),
      )

      expect(mockAddWarningMessage).not.toHaveBeenCalled()
      expect(mounted.onToolUpdated).toHaveBeenCalledOnce()
    })
  })

  BddTest().when('the update of the national tool fails', () => {
    let mounted: ReturnType<typeof mountUseUpdateToolForm>

    beforeEach(async () => {
      server.use(updateNationalToolErrorHandler)

      mounted = mountUseUpdateToolForm()
      await submit(mounted, { ...VALID_VALUES, bannerAction: ToolFormDataBannerAction.UPDATE }, BANNER)
    })

    BddTest().then('it should notify the update error', () => {
      expect(mockAddErrorMessage).toHaveBeenCalledWith(
        expect.objectContaining({ title: UPDATE_ERROR_TITLE }),
      )

      expect(mockAddSuccessMessage).not.toHaveBeenCalled()
    })

    BddTest().then('it should neither upload the banner nor call onToolUpdated', () => {
      expect(requests.some(request => request.pathname.endsWith('/banner'))).toBe(false)
      expect(mounted.onToolUpdated).not.toHaveBeenCalled()
    })
  })

  BddTest().when('the upload of the national tool banner fails', () => {
    let mounted: ReturnType<typeof mountUseUpdateToolForm>

    beforeEach(async () => {
      const INTERNAL_ERROR_TOOL = {
        ...createMockedToolDTO(0, EToolType.NATIONAL),
        id: INTERNAL_ERROR_TOOL_ID,
      }

      mounted = mountUseUpdateToolForm({
        id: INTERNAL_ERROR_TOOL_ID,
        tool: INTERNAL_ERROR_TOOL,
        isNational: true,
      })

      await submit(mounted, { ...VALID_VALUES, bannerAction: ToolFormDataBannerAction.UPDATE }, BANNER)
    })

    BddTest().then('it should notify a partial success instead of a success', () => {
      expect(findRequest('POST', getUploadNationalToolBannerUrl(INTERNAL_ERROR_TOOL_ID))).toBeDefined()

      expect(mockAddWarningMessage).toHaveBeenCalledWith({
        title: PARTIAL_SUCCESS_TITLE,
        description: PARTIAL_SUCCESS_DESCRIPTION,
      })

      expect(mockAddSuccessMessage).not.toHaveBeenCalled()
      expect(mockAddErrorMessage).not.toHaveBeenCalled()
    })

    BddTest().then('it should still call onToolUpdated as the tool was updated', () => {
      expect(mounted.onToolUpdated).toHaveBeenCalledOnce()
    })
  })

  BddTest().when('a valid local tool is submitted', () => {
    let mounted: ReturnType<typeof mountUseUpdateToolForm>

    beforeEach(async () => {
      mounted = mountUseUpdateToolForm({
        isNational: false,
      })

      await submit(mounted, { ...VALID_VALUES, bannerAction: ToolFormDataBannerAction.UPDATE }, BANNER)
    })

    BddTest().then('it should use the local tool endpoints', () => {
      expect(findRequest('PUT', getUpdateLocalToolUrl(TOOL_ID))).toBeDefined()
      expect(findRequest('POST', getUploadLocalToolBannerUrl(TOOL_ID))).toBeDefined()

      expect(findRequest('PUT', getUpdateNationalToolUrl(TOOL_ID))).toBeUndefined()
      expect(findRequest('POST', getUploadNationalToolBannerUrl(TOOL_ID))).toBeUndefined()
    })

    BddTest().then('it should notify the success and call onToolUpdated', () => {
      expect(mockAddSuccessMessage).toHaveBeenCalledWith(
        expect.objectContaining({ description: SUCCESS_MESSAGE }),
      )

      expect(mounted.onToolUpdated).toHaveBeenCalledOnce()
    })
  })

  BddTest().when('the update of the local tool fails', () => {
    let mounted: ReturnType<typeof mountUseUpdateToolForm>

    beforeEach(async () => {
      server.use(updateLocalToolErrorHandler)

      mounted = mountUseUpdateToolForm({
        isNational: false,
      })

      await submit(mounted, VALID_VALUES)
    })

    BddTest().then('it should notify the update error', () => {
      expect(mockAddErrorMessage).toHaveBeenCalledWith(
        expect.objectContaining({ title: UPDATE_ERROR_TITLE }),
      )

      expect(mockAddSuccessMessage).not.toHaveBeenCalled()
      expect(mounted.onToolUpdated).not.toHaveBeenCalled()
    })
  })

  BddTest().when('the tool identifier is undefined', () => {
    BddTest().then('it should not call the API or notify success', async () => {
      const mounted = mountUseUpdateToolForm({
        id: undefined,
      })

      await submit(mounted, VALID_VALUES)

      expect(requests).toEqual([])
      expect(mockAddSuccessMessage).not.toHaveBeenCalled()
      expect(mounted.onToolUpdated).not.toHaveBeenCalled()
    })
  })

  BddTest().when('the banner of a national tool is deleted', () => {
    let mounted: ReturnType<typeof mountUseUpdateToolForm>

    beforeEach(async () => {
      mounted = mountUseUpdateToolForm()
      await submit(mounted, { ...VALID_VALUES, bannerAction: ToolFormDataBannerAction.DELETE })
    })

    BddTest().then('it should call the delete banner endpoint and no upload', () => {
      expect(findRequest('DELETE', getDeleteNationalToolBannerUrl(TOOL_ID))).toBeDefined()
      expect(findRequest('POST', getUploadNationalToolBannerUrl(TOOL_ID))).toBeUndefined()
    })

    BddTest().then('it should notify the success and call onToolUpdated', () => {
      expect(mockAddSuccessMessage).toHaveBeenCalledWith(
        expect.objectContaining({ description: SUCCESS_MESSAGE }),
      )
      expect(mounted.onToolUpdated).toHaveBeenCalledOnce()
    })
  })

  BddTest().when('the provided tool changes', () => {
    BddTest().then('it should reset the form with the new tool values', async () => {
      const toolRef = ref(TOOL)

      const { result, unmount } = mountComposable(() => {
        const composable = useUpdateToolForm({
          id: TOOL_ID,
          isNational: true,
          tool: toolRef,
        })

        FIELD_NAMES.forEach(name => composable.form.useField({ name }))

        return composable
      }, { useTanstack: true, useI18n: true })

      unmounts.push(unmount)

      const newTool = {
        ...TOOL,
        name: 'Nouvel outil',
        description: 'Nouvelle description',
        url: 'https://www.new-example.com',
      }

      result.form.setFieldValue('name', 'Modification temporaire')

      toolRef.value = newTool
      await nextTick()

      expect(result.form.state.values).toEqual({
        name: newTool.name,
        bannerAction: ToolFormDataBannerAction.NONE,
        description: newTool.description,
        url: newTool.url,
      })
    })
  })
})
