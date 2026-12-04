import { sharedHandlers } from '#shared/__mocks__/msw/handlers'
import { setupServer } from 'msw/node'

export const server = setupServer(...sharedHandlers)
