/**
 * Sale Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/sale.go
 * GoBD compliance: Status = -1 (cancelled), 0 (draft), 1 (active), 2 (locked)
 */

import type { User } from './User.types'
import type { Appointment } from './Appointment.types'
import type { Service } from './Service.types'
import type { Consumable } from './Consumable.types'

export type InvoiceStatus = -1 | 0 | 1 | 2
export type PaymentMethod = 'cash' | 'card' | 'transfer'

export interface Sale {
  id: number
  uuid: string
  invoice_number: string
  client_id: number
  staff_id: number
  appointment_id: number | null
  subtotal: number
  vat_total: number
  total: number
  paid: number
  status: InvoiceStatus
  sale_date: string
  cancelled_at: string | null
  cancelled_by: number | null
  cancellation_reason: string | null
  created_at: string
  updated_at: string
  // Relations
  client?: User
  staff?: User
  appointment?: Appointment
  items?: SaleItem[]
  payments?: Payment[]
}

export interface SaleItem {
  id: number
  sale_id: number
  service_id: number | null
  consumable_id: number | null
  name: string
  quantity: number
  unit_price: number
  vat_rate: number
  vat_amount: number
  line_total: number
  created_at: string
  // Relations
  sale?: Sale
  service?: Service
  consumable?: Consumable
}

export interface Payment {
  id: number
  sale_id: number
  amount: number
  method: PaymentMethod
  reference: string | null
  created_at: string
  // Relations
  sale?: Sale
}
