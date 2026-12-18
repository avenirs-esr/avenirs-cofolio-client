import { accessHandlers } from '#shared/__mocks__/msw/handlers/access.handlers'
import { affiliationsHandlers } from '#shared/__mocks__/msw/handlers/affiliations.handlers'
import { filesHandlers } from '#shared/__mocks__/msw/handlers/files.handlers'
import { institutionsHandlers } from '#shared/__mocks__/msw/handlers/institutions.handlers'
import { toolsHandlers } from '#shared/__mocks__/msw/handlers/tools.handlers'

export const sharedHandlers = [
  ...accessHandlers,
  ...affiliationsHandlers,
  ...institutionsHandlers,
  ...toolsHandlers,
  ...filesHandlers
]
