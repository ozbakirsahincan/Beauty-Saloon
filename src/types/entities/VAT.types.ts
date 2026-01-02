/**
 * VAT Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/vat.go
 */

import type { Category } from './Category.types'
import type { Consumable } from './Consumable.types'
import type { Service } from './Service.types'

export interface VATRate {
  id: number
  category_id: number | null
  consumable_id: number | null
  service_id: number | null
  rate: number
  valid_from: string
  valid_to: string | null
  created_at: string
  // Relations
  category?: Category
  consumable?: Consumable
  service?: Service
}
