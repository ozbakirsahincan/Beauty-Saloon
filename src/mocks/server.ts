/**
 * MSW (Mock Service Worker) Server Setup
 *
 * Configures MSW for browser environment
 */

import { setupWorker } from 'msw/browser'
import { handlers } from './handlers'

// Create MSW worker instance
export const worker = setupWorker(...handlers)

// Start worker for development
export const startWorker = async () => {
  await worker.start({
    onUnhandledRequest: 'bypass',
    serviceWorker: {
      url: '/mockServiceWorker.js',
    },
  })
  console.log('[MSW] Mock Service Worker started')
}

// Stop worker (for cleanup in tests)
export const stopWorker = () => {
  worker.stop()
  console.log('[MSW] Mock Service Worker stopped')
}
