import type { CreateLocalToolRequest, CreateNationalToolRequest, ToolDTO, UpdateToolRequest } from '#shared/api/avenir-esr'
import {
  createMockedCreatedLocalToolDTO,
  createMockedCreatedNationalToolDTO,
  createMockedGetAvailableToolsResponse,
  createMockedGetLocalToolsResponse,
  createMockedGetNationalToolsResponse,
  createMockedToolBannerFileDTO,
  createMockedToolDTO,
  createMockedUpdatedToolDTO,
  INVALID_TOOL_ID,
  MOCKED_TOOLS_TOTAL_ELEMENTS
} from '#shared/__mocks__/fixtures/tools.fixtures'
import {
  EErrorCode,
  EToolType,
  getCreateLocalToolUrl,
  getCreateNationalToolUrl,
  getDeleteLocalToolBannerUrl,
  getDeleteLocalToolsUrl,
  getDeleteNationalToolBannerUrl,
  getDeleteNationalToolsUrl,
  getGetAvailableToolsUrl,
  getGetLocalToolsUrl,
  getGetLocalToolUrl,
  getGetNationalToolsUrl,
  getGetNationalToolUrl,
  getUpdateLocalToolUrl,
  getUpdateNationalToolUrl,
  getUploadLocalToolBannerUrl,
  getUploadNationalToolBannerUrl
} from '#shared/api/avenir-esr'
import { HttpStatusCode } from '#shared/api/http-status'
import { internalServerError, successJsonResponse } from '@avenirs-esr/shared/test-utils/msw'
import { http, HttpResponse } from 'msw'

export const INTERNAL_ERROR_TOOL_ID = 'INTERNAL_ERROR_ID'

export const getNationalToolsErrorHandler = http.get(`*${getGetNationalToolsUrl()}`, async () => {
  return internalServerError()
})

const getNationalToolsHandler = http.get(`*${getGetNationalToolsUrl()}`, async ({ request }) => {
  const searchParams = new URL(request.url).searchParams
  const page = searchParams.has('page') ? Number(searchParams.get('page')) : undefined
  const pageSize = searchParams.has('pageSize') ? Number(searchParams.get('pageSize')) : undefined

  const response = createMockedGetNationalToolsResponse({ page, pageSize }, MOCKED_TOOLS_TOTAL_ELEMENTS)

  return successJsonResponse(response)
})

export const getNationalToolsWithInvalidIdHandler = http.get(`*${getGetNationalToolsUrl()}`, async ({ request }) => {
  const searchParams = new URL(request.url).searchParams
  const page = searchParams.has('page') ? Number(searchParams.get('page')) : undefined
  const pageSize = searchParams.has('pageSize') ? Number(searchParams.get('pageSize')) : undefined
  const response = createMockedGetNationalToolsResponse({ page, pageSize }, MOCKED_TOOLS_TOTAL_ELEMENTS)

  if (response.data[0]) {
    response.data[0].id = `national-${INVALID_TOOL_ID}`
  }

  return successJsonResponse(response)
})

export const getLocalToolsErrorHandler = http.get(`*${getGetLocalToolsUrl()}`, async () => {
  return internalServerError()
})

const getLocalToolsHandler = http.get(`*${getGetLocalToolsUrl()}`, async ({ request }) => {
  const searchParams = new URL(request.url).searchParams
  const page = searchParams.has('page') ? Number(searchParams.get('page')) : undefined
  const pageSize = searchParams.has('pageSize') ? Number(searchParams.get('pageSize')) : undefined
  const type = searchParams.has('type') ? searchParams.get('type') as EToolType : undefined

  const response = createMockedGetLocalToolsResponse({ page, pageSize, type }, MOCKED_TOOLS_TOTAL_ELEMENTS)

  return successJsonResponse(response)
})

export const getLocalToolsWithInvalidIdHandler = http.get(`*${getGetLocalToolsUrl()}`, async ({ request }) => {
  const searchParams = new URL(request.url).searchParams
  const page = searchParams.has('page') ? Number(searchParams.get('page')) : undefined
  const pageSize = searchParams.has('pageSize') ? Number(searchParams.get('pageSize')) : undefined
  const type = searchParams.has('type') ? searchParams.get('type') as EToolType : undefined
  const response = createMockedGetLocalToolsResponse({ page, pageSize, type }, MOCKED_TOOLS_TOTAL_ELEMENTS)

  if (response.data[0]) {
    response.data[0].id = `local-${INVALID_TOOL_ID}`
  }

  return successJsonResponse(response)
})

export const getAvailableToolsErrorHandler = http.get(`*${getGetAvailableToolsUrl()}`, async () => {
  return internalServerError()
})

const getAvailableToolsHandler = http.get(`*${getGetAvailableToolsUrl()}`, async ({ request }) => {
  const searchParams = new URL(request.url).searchParams
  const page = searchParams.has('page') ? Number(searchParams.get('page')) : undefined
  const pageSize = searchParams.has('pageSize') ? Number(searchParams.get('pageSize')) : undefined
  const type = searchParams.has('type') ? searchParams.get('type') as EToolType : undefined

  const response = createMockedGetAvailableToolsResponse({ page, pageSize, type }, MOCKED_TOOLS_TOTAL_ELEMENTS)

  return successJsonResponse(response)
})

const getNationalToolHandler = http.get(`*${getGetNationalToolUrl(':toolId')}`, async ({ params }) => {
  const id = String(params.toolId)

  if (id === 'INVALID_ID') {
    return internalServerError()
  }

  const response: ToolDTO = { ...createMockedToolDTO(0, EToolType.NATIONAL), id }
  return successJsonResponse(response)
})

const getLocalToolHandler = http.get(`*${getGetLocalToolUrl(':toolId')}`, async ({ params }) => {
  const id = String(params.toolId)

  if (!id || id === 'INVALID_ID') {
    return internalServerError()
  }

  if (id.startsWith(EToolType.LOCAL.toLowerCase())) {
    const response: ToolDTO = { ...createMockedToolDTO(0, EToolType.LOCAL), id }
    return successJsonResponse(response)
  }

  if (id.startsWith(EToolType.REGIONAL.toLowerCase())) {
    const response: ToolDTO = { ...createMockedToolDTO(0, EToolType.REGIONAL), id }
    return successJsonResponse(response)
  }

  return successJsonResponse(createMockedToolDTO(0, EToolType.LOCAL))
})

export const createNationalToolErrorHandler = http.post(`*${getCreateNationalToolUrl()}`, async () => {
  return internalServerError()
})

const deleteNationalToolsHandler = http.delete(`*${getDeleteNationalToolsUrl()}`, async ({ request }) => {
  const toolIds = await request.json() as string[]

  if (toolIds.some(id => id.includes(INVALID_TOOL_ID))) {
    return internalServerError()
  }

  return successJsonResponse(null)
})

const deleteLocalToolsHandler = http.delete(`*${getDeleteLocalToolsUrl()}`, async ({ request }) => {
  const toolIds = await request.json() as string[]

  if (toolIds.some(id => id.includes(INVALID_TOOL_ID))) {
    return internalServerError()
  }

  return successJsonResponse(null)
})

const createNationalToolHandler = http.post(`*${getCreateNationalToolUrl()}`, async ({ request }) => {
  const body = await request.json() as CreateNationalToolRequest

  return successJsonResponse(createMockedCreatedNationalToolDTO(body))
})

export const createLocalToolErrorHandler = http.post(`*${getCreateLocalToolUrl()}`, internalServerError)

const createLocalToolHandler = http.post(`*${getCreateLocalToolUrl()}`, async ({ request }) => {
  const body = await request.json() as CreateLocalToolRequest

  return successJsonResponse(createMockedCreatedLocalToolDTO(body))
})

export const uploadNationalToolBannerErrorHandler = http.post(`*${getUploadNationalToolBannerUrl(':toolId')}`, internalServerError)

const uploadNationalToolBannerHandler = http.post(`*${getUploadNationalToolBannerUrl(':toolId')}`, async ({ params }) => {
  const toolId = String(params.toolId)

  if (toolId === INTERNAL_ERROR_TOOL_ID) {
    return internalServerError()
  }

  return successJsonResponse(createMockedToolBannerFileDTO(toolId))
})

export const uploadLocalToolBannerErrorHandler = http.post(`*${getUploadLocalToolBannerUrl(':toolId')}`, internalServerError)

const uploadLocalToolBannerHandler = http.post(`*${getUploadLocalToolBannerUrl(':toolId')}`, async ({ params }) => {
  const toolId = String(params.toolId)

  if (toolId === INTERNAL_ERROR_TOOL_ID) {
    return internalServerError()
  }

  return successJsonResponse(createMockedToolBannerFileDTO(toolId))
})

const deleteNationalToolBannerHandler = http.delete(
  `*${getDeleteNationalToolBannerUrl(':toolId')}`,
  ({ params }) => {
    const toolId = String(params.toolId)

    if (toolId === INTERNAL_ERROR_TOOL_ID) {
      return HttpResponse.json(
        {
          code: EErrorCode.TOOL_NOT_FOUND,
          message: 'Tool not found',
        },
        { status: HttpStatusCode.NOT_FOUND }
      )
    }

    return new HttpResponse(null, {
      status: HttpStatusCode.NO_CONTENT,
    })
  }
)

const deleteLocalToolBannerHandler = http.delete(
  `*${getDeleteLocalToolBannerUrl(':toolId')}`,
  ({ params }) => {
    const toolId = String(params.toolId)

    if (toolId === INTERNAL_ERROR_TOOL_ID) {
      return HttpResponse.json(
        {
          code: EErrorCode.TOOL_NOT_FOUND,
          message: 'Tool not found',
        },
        { status: HttpStatusCode.NOT_FOUND }
      )
    }

    return new HttpResponse(null, {
      status: HttpStatusCode.NO_CONTENT,
    })
  }
)

export const updateNationalToolErrorHandler = http.put(`*${getUpdateNationalToolUrl(':toolId')}`, async () => internalServerError(),)

const updateNationalToolHandler = http.put(`*${getUpdateNationalToolUrl(':toolId')}`, async ({ params, request }) => {
  const toolId = String(params.toolId)
  const body = await request.json() as UpdateToolRequest

  return successJsonResponse(createMockedUpdatedToolDTO(toolId, body, EToolType.NATIONAL))
})

export const updateLocalToolErrorHandler = http.put(`*${getUpdateLocalToolUrl(':toolId')}`, async () => internalServerError(),)

const updateLocalToolHandler = http.put(`*${getUpdateLocalToolUrl(':toolId')}`, async ({ params, request }) => {
  const toolId = String(params.toolId)
  const body = await request.json() as UpdateToolRequest

  const type = toolId.startsWith(EToolType.REGIONAL.toLowerCase())
    ? EToolType.REGIONAL
    : EToolType.LOCAL

  return successJsonResponse(createMockedUpdatedToolDTO(toolId, body, type))
})

export const toolsHandlers = [
  getNationalToolsHandler,
  getLocalToolsHandler,
  getAvailableToolsHandler,
  getNationalToolHandler,
  getLocalToolHandler,
  createNationalToolHandler,
  createLocalToolHandler,
  deleteNationalToolsHandler,
  deleteLocalToolsHandler,
  deleteNationalToolBannerHandler,
  deleteLocalToolBannerHandler,
  uploadNationalToolBannerHandler,
  uploadLocalToolBannerHandler,
  updateNationalToolHandler,
  updateLocalToolHandler,
]
