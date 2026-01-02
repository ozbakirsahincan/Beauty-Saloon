/**
 * Audit Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/audit.go
 */

import type { User } from './User.types'

export interface AuditLog {
  id: number
  entity_type: string
  entity_id: number
  action: string
  old_value: string | null
  new_value: string | null
  user_id: number
  ip_address: string | null
  user_agent: string | null
  created_at: string
  // Relations
  user?: User
}
