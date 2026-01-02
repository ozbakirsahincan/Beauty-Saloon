/**
 * Consumable Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/consumable.go
 */

import type { Category } from './Category.types'

export interface Consumable {
  id: number
  name: string
  sku: string
  description: string | null
  category_id: number
  purchase_price: number
  current_stock: number
  min_stock: number
  unit: string // ml, g, pcs, pack, etc.
  expiry_date: string | null
  supplier_name: string | null
  active: boolean
  created_at: string
  updated_at: string
  // Relations
  category?: Category
}
