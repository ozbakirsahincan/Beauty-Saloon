package models

import "time"

// TaxCategory - Vergi kategorileri (Alman sistemi)
type TaxCategory struct {
	ID          uint       `gorm:"primaryKey" json:"id"`
	Code        string     `gorm:"type:varchar(10);uniqueIndex;not null" json:"code"` // 01, 02
	Name        string     `gorm:"type:varchar(100);not null" json:"name"`            // "Voller Steuersatz", "Ermäßigter Steuersatz"
	Rate        float64    `gorm:"type:decimal(5,2);not null" json:"rate"`            // 19.00, 7.00
	Description string     `gorm:"type:text" json:"description,omitempty"`
	IsActive    bool       `gorm:"default:true" json:"isActive"`
	IsDefault   bool       `gorm:"default:false" json:"isDefault"`
	ValidFrom   *time.Time `json:"validFrom,omitempty"`
	ValidTo     *time.Time `json:"validTo,omitempty"`
	CreatedAt   time.Time  `json:"createdAt"`
	UpdatedAt   time.Time  `json:"updatedAt"`
}

// VATBreakdown - Fatura USt detayları
type VATBreakdown struct {
	ID            uint        `gorm:"primaryKey" json:"id"`
	InvoiceID     uint        `json:"invoiceId"`
	TaxCategoryID uint        `json:"taxCategoryId"`
	TaxCategory   TaxCategory `gorm:"foreignKey:TaxCategoryID" json:"taxCategory"`
	NetAmount     int         `gorm:"type:int;not null" json:"netAmount"`   // Cent cinsinden
	VATAmount     int         `gorm:"type:int;not null" json:"vatAmount"`   // Cent cinsinden
	GrossAmount   int         `gorm:"type:int;not null" json:"grossAmount"` // Cent cinsinden
	VATRate       float64     `gorm:"type:decimal(5,2);not null" json:"vatRate"`
}

// Invoice - Alman fatura sistemi
type Invoice struct {
	ID            uint     `gorm:"primaryKey" json:"id"`
	InvoiceNumber string   `gorm:"type:varchar(50);uniqueIndex;not null" json:"invoiceNumber"` // 10935
	TransactionID string   `gorm:"type:varchar(64);uniqueIndex" json:"transactionId,omitempty"`
	CustomerID    uint     `json:"customerId"`
	Customer      Customer `gorm:"foreignKey:CustomerID" json:"customer"`
	OrderID       *uint    `gorm:"index" json:"orderId,omitempty"`

	// Fatura tarihleri
	InvoiceDate   time.Time  `json:"invoiceDate"`             // Lieferdatum
	IssueDate     time.Time  `json:"issueDate"`               // Rechnungsdatum
	DueDate       time.Time  `json:"dueDate"`                 // Fälligkeitsdatum
	InfoPrintDate *time.Time `json:"infoPrintDate,omitempty"` // Infodruck

	// Vergi bilgileri
	CompanyVATNumber  string `gorm:"type:varchar(20)" json:"companyVATNumber"` // DE311901857
	CustomerVATNumber string `gorm:"type:varchar(20)" json:"customerVATNumber,omitempty"`
	TaxOffice         string `gorm:"type:varchar(100)" json:"taxOffice,omitempty"` // Finanzamt

	// Tutar bilgileri (cent cinsinden)
	SubtotalNet int `gorm:"type:int;not null" json:"subtotalNet"` // 27471 (274,71 EUR)
	SubtotalVAT int `gorm:"type:int;not null" json:"subtotalVAT"` // 3098 (30,98 EUR)
	TotalGross  int `gorm:"type:int;not null" json:"totalGross"`  // 30569 (305,69 EUR)

	// USt detayları
	VATBreakdowns []VATBreakdown `gorm:"foreignKey:InvoiceID" json:"vatBreakdowns"`

	// Ödeme bilgileri
	PaymentTerms  int    `gorm:"type:int;default:30" json:"paymentTerms"` // Zahlungsziel (gün)
	PaymentMethod string `gorm:"type:varchar(50)" json:"paymentMethod,omitempty"`

	// Banka bilgileri
	BankDetails string `gorm:"type:text" json:"bankDetails,omitempty"`
	IBAN        string `gorm:"type:varchar(34)" json:"iban,omitempty"`
	BIC         string `gorm:"type:varchar(11)" json:"bic,omitempty"`

	// Durum
	Status     string     `gorm:"type:varchar(20);default:'DRAFT'" json:"status"` // DRAFT, SENT, PAID, CANCELLED
	IsPaid     bool       `gorm:"default:false" json:"isPaid"`
	PaidDate   *time.Time `json:"paidDate,omitempty"`
	PaidAmount int        `gorm:"type:int;default:0" json:"paidAmount"`

	// Fatura kalemleri
	InvoiceItems []InvoiceItem `gorm:"foreignKey:InvoiceID" json:"invoiceItems"`

	// Notlar
	Notes         string `gorm:"type:text" json:"notes,omitempty"`
	InternalNotes string `gorm:"type:text" json:"internalNotes,omitempty"`

	// Audit
	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
	CreatedBy *uint     `json:"createdBy,omitempty"`
	UpdatedBy *uint     `json:"updatedBy,omitempty"`
}

// InvoiceSequence - Merkezi fatura numarası yönetimi
type InvoiceSequence struct {
	ID          uint      `gorm:"primaryKey" json:"id"`
	LastInvoice string    `gorm:"type:varchar(50)" json:"lastInvoice,omitempty"`
	NextInvoice string    `gorm:"type:varchar(50);not null" json:"nextInvoice"`
	UpdatedAt   time.Time `json:"updatedAt"`
}

// InvoiceItem - Fatura kalemi
type InvoiceItem struct {
	ID        uint `gorm:"primaryKey" json:"id"`
	InvoiceID uint `json:"invoiceId"`
	Position  int  `gorm:"type:int;not null" json:"position"` // Pos. (1, 2, 3...)

	// Ürün bilgileri
	ProductID   *uint    `json:"productId,omitempty"`
	Product     *Product `gorm:"foreignKey:ProductID" json:"product,omitempty"`
	SKU         string   `gorm:"type:varchar(100)" json:"sku"`                  // 790, 710, 932...
	Description string   `gorm:"type:varchar(500);not null" json:"description"` // protez tırnak

	// Miktar ve birim
	Quantity float64 `gorm:"type:decimal(10,3);not null" json:"quantity"` // 2.000
	Unit     string  `gorm:"type:varchar(20);not null" json:"unit"`       // Karton, Pack, Kasten...
	UnitCode string  `gorm:"type:varchar(10)" json:"unitCode,omitempty"`  // 02, 01

	// Fiyat bilgileri (cent cinsinden)
	UnitPriceNet int `gorm:"type:int;not null" json:"unitPriceNet"` // 7,99 EUR
	TotalNet     int `gorm:"type:int;not null" json:"totalNet"`     // 15,98 EUR

	// Vergi bilgileri
	TaxCategoryID uint        `json:"taxCategoryId"`
	TaxCategory   TaxCategory `gorm:"foreignKey:TaxCategoryID" json:"taxCategory"`
	VATRate       float64     `gorm:"type:decimal(5,2);not null" json:"vatRate"` // 19.00, 7.00
	VATAmount     int         `gorm:"type:int;not null" json:"vatAmount"`        // USt tutarı
	TotalGross    int         `gorm:"type:int;not null" json:"totalGross"`       // Brüt toplam

	CreatedAt time.Time `json:"createdAt"`
	UpdatedAt time.Time `json:"updatedAt"`
}
