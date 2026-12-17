import type { QuickLinksDTO } from '@avenirs-esr/shared/api/avenir-esr'
import type { PathParams } from 'msw'
import {
  EUserCategory,
  getGetQuickLinksUrl

} from '@avenirs-esr/shared/api/avenir-esr'
import { successJsonResponse } from '@avenirs-esr/shared/test-utils/msw'
import { http } from 'msw'
import { mockedStaffQuickLinks } from '@/__mocks__/fixtures/user.fixtures'

export const userHandlers = [
  http.get<PathParams, QuickLinksDTO>(`*${getGetQuickLinksUrl(EUserCategory.STAFF)}`, () =>
    successJsonResponse(mockedStaffQuickLinks))
]
