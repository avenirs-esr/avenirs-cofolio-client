import { accessHandlers } from '#shared/__mocks__/msw/handlers/access.handlers'
import { toolsHandlers } from '#shared/__mocks__/msw/handlers/tools.handlers'

export const sharedHandlers = [
  ...accessHandlers,
  ...toolsHandlers,
]
