/**
 * Service Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/service.go
 */

import type { Category } from './Category.types'
import type { Consumable } from './Consumable.types'

export interface Service {
  id: number
  name: string
  description: string | null
  category_id: number
  base_price: number
  duration: number // minutes
  active: boolean
  display_order: number
  created_at: string
  updated_at: string
  // Relations
  category?: Category
  service_consumables?: ServiceConsumable[]
}

export interface ServiceConsumable {
  id: number
  service_id: number
  consumable_id: number
  quantity: number
  created_at: string
  // Relations
  service?: Service
  consumable?: Consumable
}
