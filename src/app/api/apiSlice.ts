import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

/**
 * RTK Query Base API Slice
 *
 * All API endpoints should be injected as:
 * - productsApi → injectEndpoints({ endpoints: build => ({ ... }) })
 * - ordersApi → injectEndpoints({ endpoints: build => ({ ... }) })
 */

export const apiSlice = createApi({
  reducerPath: 'api',
  baseQuery: fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL || 'http://localhost:4000',
    prepareHeaders: (headers) => {
      // Get token from localStorage if exists
      const token = localStorage.getItem('token')
      if (token) {
        headers.set('Authorization', `Bearer ${token}`)
      }
      return headers
    },
  }),
  tagTypes: ['Product', 'Order', 'Customer', 'Service', 'Appointment', 'Staff'],
  endpoints: () => ({}),
})

export type RootStateWithApi = ReturnType<typeof apiSlice.reducer>
