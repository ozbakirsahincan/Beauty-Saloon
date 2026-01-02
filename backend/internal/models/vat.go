package models

import (
	"time"

	"github.com/shopspring/decimal"
)

// VATRate represents a VAT tax rate for a specific period
type VATRate struct {
	ID           uint        `gorm:"primaryKey" json:"id"`
	CategoryID   *uint       `gorm:"index" json:"category_id,omitempty"`
	ConsumableID *uint       `gorm:"index" json:"consumable_id,omitempty"`
	ServiceID    *uint       `gorm:"index" json:"service_id,omitempty"`
	Rate         decimal.Decimal `gorm:"type:decimal(5,2);not null" json:"rate"`
	ValidFrom    time.Time   `gorm:"not null;index" json:"valid_from"`
	ValidTo      *time.Time  `json:"valid_to,omitempty"`
	CreatedAt    time.Time   `json:"created_at"`
	Category     *Category   `gorm:"foreignKey:CategoryID" json:"category,omitempty"`
	Consumable   *Consumable `gorm:"foreignKey:ConsumableID" json:"consumable,omitempty"`
	Service      *Service    `gorm:"foreignKey:ServiceID" json:"service,omitempty"`
}

// TableName specifies the table name for VATRate
func (VATRate) TableName() string {
	return "vat_rates"
}
