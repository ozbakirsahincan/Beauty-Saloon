/**
 * Invoice Entity Types (German System)
 *
 * Backend DTO: 1:1 mapping with internal/models/invoice.go
 */

export interface Invoice {
  id: number
  invoiceNumber: string
  transactionId: string | null
  customerId: number
  customer: Customer
  orderId: number | null

  // Fatura tarihleri
  invoiceDate: string // Lieferdatum
  issueDate: string   // Rechnungsdatum
  dueDate: string     // Fälligkeitsdatum
  infoPrintDate: string | null // Infodruck

  // Vergi bilgileri
  companyVATNumber: string // DE311901857
  customerVATNumber: string | null
  taxOffice: string | null

  // Tutar bilgileri (cent cinsinden)
  subtotalNet: number
  subtotalVAT: number
  totalGross: number

  // USt detayları
  vatBreakdowns: VATBreakdown[]

  // Ödeme bilgileri
  paymentTerms: number // Zahlungsziel (gün)
  paymentMethod: string | null

  // Banka bilgileri
  bankDetails: string | null
  iban: string | null
  bic: string | null

  // Durum
  status: string // DRAFT, SENT, PAID, CANCELLED
  isPaid: boolean
  paidDate: string | null
  paidAmount: number

  // Fatura kalemleri
  invoiceItems: InvoiceItem[]

  // Notlar
  notes: string | null
  internalNotes: string | null

  createdAt: string
  updatedAt: string
  createdBy: number | null
  updatedBy: number | null
}

export interface VATBreakdown {
  id: number
  invoiceId: number
  taxCategoryId: number
  taxCategory: TaxCategory
  netAmount: number   // cent cinsinden
  vatAmount: number   // cent cinsinden
  grossAmount: number // cent cinsinden
  vatRate: number
}

export interface TaxCategory {
  id: number
  code: string // 01, 02
  name: string // "Voller Steuersatz", "Ermäßigter Steuersatz"
  rate: number // 19.00, 7.00
  description: string | null
  isActive: boolean
  isDefault: boolean
  validFrom: string | null
  validTo: string | null
  createdAt: string
  updatedAt: string
}

export interface InvoiceItem {
  id: number
  invoiceId: number
  position: number // Pos. (1, 2, 3...)

  // Ürün bilgileri
  productId: number | null
  product: Product | null
  sku: string
  description: string // protez tırnak

  // Miktar ve birim
  quantity: number // 2.000
  unit: string     // Karton, Pack, Kasten...
  unitCode: string | null // 02, 01

  // Fiyat bilgileri (cent cinsinden)
  unitPriceNet: number // 7,99 EUR
  totalNet: number     // 15,98 EUR

  // Vergi bilgileri
  taxCategoryId: number
  taxCategory: TaxCategory
  vatRate: number // 19.00, 7.00
  vatAmount: number
  totalGross: number

  createdAt: string
  updatedAt: string
}

export interface InvoiceSequence {
  id: number
  lastInvoice: string | null
  nextInvoice: string
  updatedAt: string
}
