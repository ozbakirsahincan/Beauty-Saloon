/**
 * Customer Entity Types
 *
 * Backend DTO: 1:1 mapping with internal/models/customer.go
 */

export interface Customer {
  id: number
  customerCode: string
  contactPerson: string
  email: string | null
  phone: string
  mobile: string | null
  address: string | null
  city: string | null
  district: string | null
  postalCode: string | null
  country: string
  website: string | null

  // İndirim ve fiyatlandırma
  discountRate: number
  priceGroup: string // STANDARD, VIP, WHOLESALE
  notes: string | null

  // Login bilgileri
  loginEmail: string
  // Password never sent in response

  isActive: boolean
  registrationDate: string
  lastOrderDate: string | null
  totalOrderCount: number
  totalOrderAmount: number // cent cinsinden

  createdBy: number | null
  updatedBy: number | null
  createdAt: string
  updatedAt: string
  deletedAt: string | null

  // İlişkiler
  addresses?: Address[]
}

export interface Address {
  id: number
  customerId: number
  firstName: string
  lastName: string
  street: string
  houseNumber: string | null
  postalCode: string
  city: string
  state: string | null
  country: string
  phone: string | null
  email: string | null
  notes: string | null
  isActive: boolean
  createdAt: string
  updatedAt: string
  deletedAt: string | null
}
