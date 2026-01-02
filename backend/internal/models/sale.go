package models

import (
	"time"

	"github.com/shopspring/decimal"
	"gorm.io/gorm"
)

// InvoiceStatus represents the status of an invoice/sale
type InvoiceStatus int

const (
	InvoiceStatusDraft     InvoiceStatus = 0
	InvoiceStatusActive    InvoiceStatus = 1
	InvoiceStatusCancelled InvoiceStatus = -1
	InvoiceStatusLocked    InvoiceStatus = 2 // GoBD compliance
)

// PaymentMethod represents the payment method
type PaymentMethod string

const (
	PaymentCash     PaymentMethod = "cash"
	PaymentCard     PaymentMethod = "card"
	PaymentTransfer PaymentMethod = "transfer"
)

// Sale represents a sale transaction
type Sale struct {
	ID                  uint           `gorm:"primaryKey" json:"id"`
	UUID                string         `gorm:"uniqueIndex;size:36" json:"uuid"`
	InvoiceNumber       string         `gorm:"uniqueIndex;size:50;not null" json:"invoice_number"`
	ClientID            uint           `gorm:"not null;index" json:"client_id"`
	StaffID             uint           `gorm:"not null;index" json:"staff_id"`
	AppointmentID       *uint          `gorm:"index" json:"appointment_id"`
	Subtotal            decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"subtotal"`
	VATTotal            decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"vat_total"`
	Total               decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"total"`
	Paid                decimal.Decimal `gorm:"type:decimal(10,2);not null;default:0" json:"paid"`
	Status              InvoiceStatus  `gorm:"size:20;not null;default:1" json:"status"`
	SaleDate            time.Time      `gorm:"not null;index" json:"sale_date"`
	CancelledAt         *time.Time     `json:"cancelled_at,omitempty"`
	CancelledBy         *uint          `json:"cancelled_by,omitempty"`
	CancellationReason  string         `gorm:"type:text" json:"cancellation_reason,omitempty"`
	CreatedAt           time.Time      `json:"created_at"`
	UpdatedAt           time.Time      `json:"updated_at"`
	DeletedAt           gorm.DeletedAt `gorm:"index" json:"-"`
	Client              User           `gorm:"foreignKey:ClientID" json:"client,omitempty"`
	Staff               User           `gorm:"foreignKey:StaffID" json:"staff,omitempty"`
	Appointment         *Appointment   `gorm:"foreignKey:AppointmentID" json:"appointment,omitempty"`
	Items               []SaleItem     `gorm:"foreignKey:SaleID" json:"items,omitempty"`
	Payments            []Payment      `gorm:"foreignKey:SaleID" json:"payments,omitempty"`
}

// SaleItem represents an item in a sale
type SaleItem struct {
	ID           uint            `gorm:"primaryKey" json:"id"`
	SaleID       uint            `gorm:"not null;index" json:"sale_id"`
	ServiceID    *uint           `gorm:"index" json:"service_id,omitempty"`
	ConsumableID *uint           `gorm:"index" json:"consumable_id,omitempty"`
	Name         string          `gorm:"size:200;not null" json:"name"`
	Quantity     decimal.Decimal `gorm:"type:decimal(10,3);not null" json:"quantity"`
	UnitPrice    decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"unit_price"`
	VATRate      decimal.Decimal `gorm:"type:decimal(5,2);not null" json:"vat_rate"`
	VATAmount    decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"vat_amount"`
	LineTotal    decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"line_total"`
	CreatedAt    time.Time       `json:"created_at"`
	Sale         Sale            `gorm:"foreignKey:SaleID" json:"-"`
	Service      *Service        `gorm:"foreignKey:ServiceID" json:"service,omitempty"`
	Consumable   *Consumable     `gorm:"foreignKey:ConsumableID" json:"consumable,omitempty"`
}

// Payment represents a payment for a sale
type Payment struct {
	ID        uint          `gorm:"primaryKey" json:"id"`
	SaleID    uint          `gorm:"not null;index" json:"sale_id"`
	Amount    decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"amount"`
	Method    PaymentMethod `gorm:"size:20;not null" json:"method"`
	Reference string        `gorm:"size:200" json:"reference"`
	CreatedAt time.Time     `json:"created_at"`
	Sale      Sale          `gorm:"foreignKey:SaleID" json:"-"`
}

// TableName specifies the table name for Sale
func (Sale) TableName() string {
	return "sales"
}

// TableName specifies the table name for SaleItem
func (SaleItem) TableName() string {
	return "sale_items"
}

// TableName specifies the table name for Payment
func (Payment) TableName() string {
	return "payments"
}
