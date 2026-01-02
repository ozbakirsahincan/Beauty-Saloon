/**
 * Cash Register Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/cash_register.go
 */

import type { User } from './User.types'

export type RegisterStatus = 'open' | 'closed'

export interface CashRegister {
  id: number
  staff_id: number
  opening_amount: number
  closing_amount: number | null
  expected_amount: number | null
  difference: number | null
  opening_time: string
  closing_time: string | null
  status: RegisterStatus
  notes: string | null
  created_at: string
  updated_at: string
  // Relations
  staff?: User
}
