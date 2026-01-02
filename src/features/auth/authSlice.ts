/**
 * Auth Slice - Redux State Management
 *
 * Manages authentication state:
 * - user: Current authenticated user
 * - token: JWT token stored in Redux + localStorage
 * - isAuthenticated: Derived from user presence
 */

import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { User } from '../../types/entities/User.types'

/**
 * Auth state interface
 */
interface AuthState {
  user: User | null
  token: string | null
}

/**
 * Initialize state from localStorage
 */
const getInitialState = (): AuthState => {
  const token = localStorage.getItem('token')
  const userJson = localStorage.getItem('user')

  let user: User | null = null
  if (userJson) {
    try {
      user = JSON.parse(userJson)
    } catch {
      localStorage.removeItem('user')
    }
  }

  return {
    user,
    token,
  }
}

/**
 * Auth slice definition
 */
const authSlice = createSlice({
  name: 'auth',
  initialState: getInitialState(),
  reducers: {
    /**
     * Set auth credentials (user + token)
     * Stores in Redux state and localStorage
     */
    setCredentials: (state, action: PayloadAction<{ user: User; token: string }>) => {
      const { user, token } = action.payload
      state.user = user
      state.token = token

      // Persist to localStorage
      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))
    },

    /**
     * Logout - clear auth state
     * Removes from Redux state and localStorage
     */
    logout: (state) => {
      state.user = null
      state.token = null

      // Clear localStorage
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    },

    /**
     * Update user data (e.g., profile update)
     */
    updateUser: (state, action: PayloadAction<Partial<User>>) => {
      if (state.user) {
        state.user = { ...state.user, ...action.payload }
        localStorage.setItem('user', JSON.stringify(state.user))
      }
    },
  },
})

// Export actions
export const { setCredentials, logout, updateUser } = authSlice.actions

// Export selectors
export const selectAuth = (state: { auth: AuthState }) => state.auth
export const selectUser = (state: { auth: AuthState }) => state.auth.user
export const selectToken = (state: { auth: AuthState }) => state.auth.token
export const selectIsAuthenticated = (state: { auth: AuthState }) => !!state.auth.user

// Export reducer
export default authSlice.reducer
