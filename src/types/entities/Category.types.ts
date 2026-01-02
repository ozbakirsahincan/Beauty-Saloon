/**
 * Category Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/category.go
 * 3-tier hierarchy: Main > Sub > Sub-Sub
 */

export interface Category {
  id: number
  name: string
  description: string | null
  parent_id: number | null
  level: number
  path: string
  active: boolean
  display_order: number
  created_at: string
  updated_at: string
  // Relations
  parent?: Category
  children?: Category[]
  services?: Service[]
}

// Re-export to avoid circular dependency
import type { Service } from './Service.types'
