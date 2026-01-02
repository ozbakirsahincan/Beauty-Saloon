/**
 * Test Utilities
 *
 * Custom render function with Redux Provider and MSW
 */

import { render } from '@testing-library/react'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'
import { apiSlice } from '@/app/api/apiSlice'
import type { ReactElement } from 'react'

// Create a test store with the API slice
export const createTestStore = () => {
  return configureStore({
    reducer: {
      [apiSlice.reducerPath]: apiSlice.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(apiSlice.middleware),
  })
}

// Custom render with Redux Provider
export const renderWithProviders = (
  ui: ReactElement,
  {
    store = createTestStore(),
    ...renderOptions
  }: {
    store?: ReturnType<typeof createTestStore>
  } = {}
) => {
  const Wrapper = ({ children }: { children: React.ReactNode }) => {
    return <Provider store={store}>{children}</Provider>
  }

  return {
    store,
    ...render(ui, { wrapper: Wrapper, ...renderOptions }),
  }
}

// Re-export everything from testing-library
/* eslint-disable react-refresh/only-export-components */
export * from '@testing-library/react'
export { default as userEvent } from '@testing-library/user-event'
