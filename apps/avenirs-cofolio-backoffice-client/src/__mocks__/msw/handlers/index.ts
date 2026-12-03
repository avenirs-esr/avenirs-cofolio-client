import { accessHandlers } from '@avenirs-esr/shared/mocks/msw/access'
import { toolsHandlers } from '@avenirs-esr/shared/mocks/msw/tools'
import { cguHandlers } from '@/__mocks__/msw/handlers/cgu.handlers'
import { globalAlertHandlers } from '@/__mocks__/msw/handlers/global-alert.handlers'

export const handlers = [
  ...cguHandlers,
  ...globalAlertHandlers,
]

export const sharedHandlers = [
  ...toolsHandlers,
  ...accessHandlers,
]
