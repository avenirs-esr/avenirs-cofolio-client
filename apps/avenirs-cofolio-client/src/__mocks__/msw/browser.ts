import { setupWorker } from 'msw/browser'
import { handlers, sharedHandlers } from '@/__mocks__/msw/handlers'

export const worker = setupWorker(...handlers, ...sharedHandlers)
