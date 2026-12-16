import type {
  CreateLocalToolRequest,
  CreateNationalToolRequest,
  FileDTO,
  GetLocalToolsParams,
  GetNationalToolsParams,
  PagedResponseToolDTO,
  ToolDTO,
  UpdateToolRequest
} from '#shared/api/avenir-esr'
import { EFileType, EToolType } from '#shared/api/avenir-esr'
import { PageSizes } from '@avenirs-esr/avenirs-dsav'

export const MOCKED_TOOLS_TOTAL_ELEMENTS = 30
export const INVALID_TOOL_ID = 'INVALID_ID'

export function createMockedToolDTO (index: number, forcedType?: EToolType): ToolDTO {
  let type = EToolType.LOCAL

  if (!forcedType && index % 2 === 0) {
    type = EToolType.REGIONAL
  }

  if (forcedType) {
    type = forcedType
  }
  const createdAt = new Date(Date.UTC(2024, 0, 1 + index, 10, 30))
  const updatedAt = new Date(createdAt.getTime() + 24 * 60 * 60 * 1000)

  return {
    id: `${type.toLowerCase()}-tool-${index}`,
    name: `Outil ${type.toLowerCase()} ${index}`,
    description: `Description pour l'outil ${type.toLowerCase()} ${index}`,
    url: `https://example.com/${type.toLowerCase()}-tool-${index}`,
    type,
    createdAt: createdAt.toISOString(),
    updatedAt: updatedAt.toISOString(),
  }
}

export function createMockedToolDTOs (count: number, forcedType?: EToolType): ToolDTO[] {
  return Array.from({ length: count }, (_, index) => createMockedToolDTO(index, forcedType))
}

export function createMockedGetNationalToolsResponse (
  getNationalToolsParams: GetNationalToolsParams,
  totalElements: number
): PagedResponseToolDTO {
  const { page = 0, pageSize = PageSizes.TWELVE } = getNationalToolsParams

  const mockedNationalTools = createMockedToolDTOs(totalElements, EToolType.NATIONAL)

  const start = page * pageSize
  const end = start + pageSize
  const paginatedNationalTools = mockedNationalTools.slice(start, end)
  const totalPages = Math.ceil(mockedNationalTools.length / pageSize)

  return {
    data: paginatedNationalTools,
    page: { pageSize, totalElements: mockedNationalTools.length, totalPages, page }
  }
}

export function createMockedGetLocalToolsResponse (
  getLocalToolsParams: GetLocalToolsParams,
  totalElements: number
): PagedResponseToolDTO {
  const { page = 0, pageSize = PageSizes.TWELVE } = getLocalToolsParams

  const mockedLocalTools = createMockedToolDTOs(totalElements)

  let filteredLocalTools = mockedLocalTools

  if (getLocalToolsParams.type) {
    filteredLocalTools = filteredLocalTools.filter(tool => tool.type === getLocalToolsParams.type)
  }

  const start = page * pageSize
  const end = start + pageSize
  const paginatedLocalTools = filteredLocalTools.slice(start, end)
  const totalPages = Math.ceil(filteredLocalTools.length / pageSize)

  return {
    data: paginatedLocalTools,
    page: { pageSize, totalElements: filteredLocalTools.length, totalPages, page }
  }
}

export function createMockedGetAvailableToolsResponse (
  getAvailableToolsParams: GetLocalToolsParams,
  totalElements: number
): PagedResponseToolDTO {
  const { page = 0, pageSize = PageSizes.TWELVE } = getAvailableToolsParams

  const mockedAvailableTools = createMockedToolDTOs(totalElements)

  let filteredAvailableTools = mockedAvailableTools

  if (getAvailableToolsParams.type) {
    filteredAvailableTools = filteredAvailableTools.filter(tool => tool.type === getAvailableToolsParams.type)
  }

  const start = page * pageSize
  const end = start + pageSize
  const paginatedAvailableTools = filteredAvailableTools.slice(start, end)
  const totalPages = Math.ceil(filteredAvailableTools.length / pageSize)

  return {
    data: paginatedAvailableTools,
    page: { pageSize, totalElements: filteredAvailableTools.length, totalPages, page }
  }
}

export const CREATED_TOOL_ID = 'created-tool-id'

export function createMockedCreatedNationalToolDTO (request: CreateNationalToolRequest, overrides: Partial<ToolDTO> = {}): ToolDTO {
  const createdAt = new Date().toISOString()
  return {
    id: CREATED_TOOL_ID,
    name: request.name,
    description: request.description,
    url: request.url,
    type: EToolType.NATIONAL,
    createdAt,
    updatedAt: createdAt,
    ...overrides,
  }
}

export function createMockedCreatedLocalToolDTO (request: CreateLocalToolRequest, overrides: Partial<ToolDTO> = {}): ToolDTO {
  const createdAt = new Date().toISOString()
  return {
    id: CREATED_TOOL_ID,
    name: request.name,
    description: request.description,
    url: request.url,
    type: EToolType.LOCAL,
    ...(request.institutionId && { institution: { id: request.institutionId, name: 'Établissement' } }),
    createdAt,
    updatedAt: createdAt,
    ...overrides,
  }
}

export function createMockedToolBannerFileDTO (toolId: string, fileName = 'banner.png'): FileDTO {
  return {
    id: `${toolId}-banner`,
    fileName,
    fileType: EFileType.PNG,
    fileSize: 1024,
    url: `https://example.com/${toolId}/${fileName}`,
    uploadedAt: '2026-11-23T10:00:00Z',
  }
}

export function createMockedUpdatedToolDTO (
  toolId: string,
  request: UpdateToolRequest,
  type: EToolType,
  overrides: Partial<ToolDTO> = {},
): ToolDTO {
  return {
    ...createMockedToolDTO(0, type),
    id: toolId,
    ...request,
    ...overrides,
  }
}
