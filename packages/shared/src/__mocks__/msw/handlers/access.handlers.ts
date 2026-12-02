import { generateStaffScopeInstitutionsDTO } from '#shared/__mocks__/fixtures/access.fixtures'
import { getStaffScopeInstitutionsUrl } from '#shared/api/avenir-esr/index'
import { internalServerError, successJsonResponse } from '#shared/test-utils/msw/index'
import { http } from 'msw'

export const getStaffScopeInstitutionsErrorHandler = http.get(`*${getStaffScopeInstitutionsUrl()}`, async () => {
  return internalServerError()
})

function createStaffScopeInstitutionsHandler (primaryCount: number, secondaryCount: number) {
  return http.get(`*${getStaffScopeInstitutionsUrl()}`, async () => {
    const response = generateStaffScopeInstitutionsDTO(primaryCount, secondaryCount)

    return successJsonResponse(response)
  })
}

export const getStaffScopeInstitutionsOnlyPrimaryHandler = createStaffScopeInstitutionsHandler(20, 0)
export const getStaffScopeInstitutionsOnlySecondaryHandler = createStaffScopeInstitutionsHandler(0, 20)

export const accessHandlers = [
  createStaffScopeInstitutionsHandler(20, 20),
]
