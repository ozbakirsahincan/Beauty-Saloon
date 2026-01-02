package models

import (
	"time"

	"github.com/shopspring/decimal"
)

// Consumable represents inventory items (consumables)
type Consumable struct {
	ID            uint          `gorm:"primaryKey" json:"id"`
	Name          string        `gorm:"size:200;not null" json:"name"`
	SKU           string        `gorm:"size:50;uniqueIndex" json:"sku"`
	Description   string        `gorm:"type:text" json:"description"`
	CategoryID    uint          `gorm:"not null;index" json:"category_id"`
	PurchasePrice decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"purchase_price"`
	CurrentStock  decimal.Decimal `gorm:"type:decimal(10,3);not null;default:0" json:"current_stock"`
	MinStock      decimal.Decimal `gorm:"type:decimal(10,3);not null" json:"min_stock"`
	Unit          string        `gorm:"size:20;not null" json:"unit"` // ml, g, pcs, etc
	ExpiryDate    *time.Time    `json:"expiry_date"`
	SupplierName  string        `gorm:"size:200" json:"supplier_name"`
	Active        bool          `gorm:"default:true" json:"active"`
	CreatedAt     string        `json:"created_at"`
	UpdatedAt     string        `json:"updated_at"`
	Category      Category      `gorm:"foreignKey:CategoryID" json:"category,omitempty"`
}

// TableName specifies the table name for Consumable
func (Consumable) TableName() string {
	return "consumables"
}
