/**
 * User Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/user.go
 */

export type UserRole = 'admin' | 'supervisor' | 'clerk' | 'client'

export interface User {
  id: number
  uuid: string
  email: string
  first_name: string
  last_name: string
  phone: string
  role: UserRole
  active: boolean
  created_at: string
  updated_at: string
}

// ============================================
// REQUEST TYPES
// ============================================

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  email: string
  password: string
  first_name: string
  last_name: string
  phone?: string
}

// ============================================
// RESPONSE TYPES
// ============================================

export interface AuthResponse {
  token: string
  user: User
}
