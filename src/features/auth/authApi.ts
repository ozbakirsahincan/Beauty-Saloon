/**
 * Auth API - RTK Query
 *
 * Provides authentication endpoints:
 * - login: POST /api/v1/auth/login
 * - register: POST /api/v1/auth/register
 * - getMe: GET /api/v1/auth/me
 */

import { apiSlice } from '../../app/api/apiSlice'
import type { AuthResponse, LoginRequest, RegisterRequest, User } from '../../types/entities/User.types'

/**
 * Auth API with injected endpoints
 */
export const authApi = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    /**
     * Login with email and password
     * POST /api/v1/auth/login
     */
    login: build.mutation<AuthResponse, LoginRequest>({
      query: (credentials) => ({
        url: '/api/v1/auth/login',
        method: 'POST',
        body: credentials,
      }),
      // Transform error to extract message from backend response
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Login failed'
      },
    }),

    /**
     * Register a new user
     * POST /api/v1/auth/register
     */
    register: build.mutation<AuthResponse, RegisterRequest>({
      query: (userData) => ({
        url: '/api/v1/auth/register',
        method: 'POST',
        body: userData,
      }),
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Registration failed'
      },
    }),

    /**
     * Get current authenticated user
     * GET /api/v1/auth/me
     * Requires JWT token in Authorization header
     */
    getMe: build.query<User, void>({
      query: () => '/api/v1/auth/me',
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Failed to fetch user'
      },
    }),
  }),
})

// Export hooks for usage in components
export const { useLoginMutation, useRegisterMutation, useGetMeQuery } = authApi
