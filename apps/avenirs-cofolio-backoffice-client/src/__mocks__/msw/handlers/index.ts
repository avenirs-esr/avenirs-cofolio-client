import { sharedHandlers } from '@avenirs-esr/shared/mocks/msw'
import { cguHandlers } from '@/__mocks__/msw/handlers/cgu.handlers'
import { globalAlertHandlers } from '@/__mocks__/msw/handlers/global-alert.handlers'
import { userHandlers } from '@/__mocks__/msw/handlers/user.handlers'

export const handlers = [
  ...sharedHandlers,
  ...cguHandlers,
  ...globalAlertHandlers,
  ...userHandlers,
]
