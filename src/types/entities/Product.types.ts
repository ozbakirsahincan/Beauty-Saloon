/**
 * Product Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/product.go
 */

export type ProductType = 'physical' | 'service' | 'consumable' | 'digital' | 'bundle'

export interface Product {
  id: number
  productSku: string
  barcode: string | null
  name: string
  nameDe: string | null
  nameTr: string | null
  shortDesc: string | null
  description: string | null
  descriptionDe: string | null
  descriptionTr: string | null

  productType: ProductType
  categoryId: number | null
  category: Category | null
  consumableId: number | null

  // E-ticaret fiyatları
  priceNet: number
  priceGross: number
  priceWeekend: number | null
  comparePriceNet: number | null

  // Maliyet muhasebesi
  purchasePrice: number
  costPrice: number | null
  profitMargin: number | null

  // Vergi bilgileri
  taxRate: number
  taxCategoryId: number | null

  // Stok yönetimi
  stockQuantity: number
  minStockLevel: number
  reorderLevel: number
  allowBackorder: boolean

  // Servis özellikleri
  durationMinutes: number | null
  bufferMinutes: number | null
  requiresDeposit: boolean
  depositAmount: number | null
  onlineBookable: boolean

  // Varyasyonlar
  hasVariants: boolean
  variantOptions: string[] | null
  parentProductId: number | null

  // SEO ve medya
  slug: string | null
  metaTitle: string | null
  metaDescription: string | null
  images: string[] | null

  // Durum ve görünüm
  isActive: boolean
  isFeatured: boolean
  isNew: boolean
  availableFrom: string | null
  availableTo: string | null

  // Ağırlık ve boyutlar
  weight: number | null
  width: number | null
  height: number | null
  length: number | null

  // Tedarikçi bilgileri
  supplierId: number | null
  supplierSku: string | null
  supplierName: string | null

  // Notlar
  internalNotes: string | null
  customFields: Record<string, unknown> | null

  createdAt: string
  updatedAt: string
  deletedAt: string | null
  createdBy: number | null
  updatedBy: number | null

  // İlişkiler
  variants?: Product[]
  serviceConsumables?: ServiceConsumable[]
}

export interface ProductVariant {
  id: number
  productId: number
  variantName: string
  variantSku: string
  priceNet: number
  priceGross: number
  stockQuantity: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface ProductPricing {
  id: number
  productId: number
  priceGroup: string // VIP, WHOLESALE
  priceNet: number
  priceGross: number
  minQuantity: number
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface ProductReview {
  id: number
  productId: number
  customerId: number
  rating: number // 1-5
  title: string | null
  review: string | null
  isVerified: boolean
  isApproved: boolean
  createdAt: string
  updatedAt: string
}
