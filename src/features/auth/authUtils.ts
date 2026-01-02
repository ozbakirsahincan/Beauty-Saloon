/**
 * Auth Utilities - Role-Based Access Control
 *
 * Helper functions for checking user permissions
 */

import type { User, UserRole } from '../../types/entities/User.types'

/**
 * Check if user has a specific role
 */
export const hasRole = (user: User | null, role: UserRole): boolean => {
  return user?.role === role
}

/**
 * Check if user has any of the specified roles
 */
export const hasAnyRole = (user: User | null, roles: UserRole[]): boolean => {
  return user ? roles.includes(user.role) : false
}

/**
 * Check if user is an admin
 */
export const isAdmin = (user: User | null): boolean => hasRole(user, 'admin')

/**
 * Check if user is a supervisor
 */
export const isSupervisor = (user: User | null): boolean => hasRole(user, 'supervisor')

/**
 * Check if user is a clerk
 */
export const isClerk = (user: User | null): boolean => hasRole(user, 'clerk')

/**
 * Check if user is a client
 */
export const isClient = (user: User | null): boolean => hasRole(user, 'client')

/**
 * Check if user is staff (admin, supervisor, or clerk)
 */
export const isStaff = (user: User | null): boolean =>
  hasAnyRole(user, ['admin', 'supervisor', 'clerk'])

/**
 * Check if user can access admin features
 */
export const canAccessAdmin = (user: User | null): boolean =>
  hasAnyRole(user, ['admin', 'supervisor'])

/**
 * Check if user can manage sales
 */
export const canManageSales = (user: User | null): boolean =>
  hasAnyRole(user, ['admin', 'supervisor', 'clerk'])

/**
 * Check if user can manage inventory
 */
export const canManageInventory = (user: User | null): boolean =>
  hasAnyRole(user, ['admin', 'supervisor'])

/**
 * Check if user can manage appointments
 */
export const canManageAppointments = (user: User | null): boolean =>
  hasAnyRole(user, ['admin', 'supervisor', 'clerk'])

/**
 * Get user display name
 */
export const getDisplayName = (user: User | null): string => {
  if (!user) return 'Guest'
  return `${user.first_name} ${user.last_name}`.trim() || user.email
}

/**
 * Get user initials
 */
export const getUserInitials = (user: User | null): string => {
  if (!user) return 'G'
  const first = user.first_name?.[0] || ''
  const last = user.last_name?.[0] || ''
  return (first + last).toUpperCase() || user.email[0]?.toUpperCase() || 'G'
}
