import { setupServer } from 'msw/node'
import { handlers, sharedHandlers } from '@/__mocks__/msw/handlers'

export const server = setupServer(...handlers, ...sharedHandlers)
