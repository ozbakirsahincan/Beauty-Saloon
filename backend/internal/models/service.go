package models

import (
	"github.com/shopspring/decimal"
)

// Service represents a service offered by the salon
type Service struct {
	ID                   uint                  `gorm:"primaryKey" json:"id"`
	Name                 string                `gorm:"size:200;not null" json:"name"`
	Description          string                `gorm:"type:text" json:"description"`
	CategoryID           uint                  `gorm:"not null;index" json:"category_id"`
	BasePrice            decimal.Decimal       `gorm:"type:decimal(10,2);not null" json:"base_price"`
	Duration             int                   `gorm:"not null" json:"duration"` // minutes
	Active               bool                  `gorm:"default:true" json:"active"`
	DisplayOrder         int                   `gorm:"default:0" json:"display_order"`
	CreatedAt            string                `json:"created_at"`
	UpdatedAt            string                `json:"updated_at"`
	Category             Category              `gorm:"foreignKey:CategoryID" json:"category,omitempty"`
	ServiceConsumables   []ServiceConsumable   `gorm:"foreignKey:ServiceID" json:"service_consumables,omitempty"`
}

// ServiceConsumable links a service to its required consumables
type ServiceConsumable struct {
	ID           uint        `gorm:"primaryKey" json:"id"`
	ServiceID    uint        `gorm:"not null;index" json:"service_id"`
	ConsumableID uint        `gorm:"not null;index" json:"consumable_id"`
	Quantity     decimal.Decimal `gorm:"type:decimal(10,3);not null" json:"quantity"`
	CreatedAt    string      `json:"created_at"`
	Service      Service     `gorm:"foreignKey:ServiceID" json:"-"`
	Consumable   Consumable  `gorm:"foreignKey:ConsumableID" json:"consumable,omitempty"`
}

// TableName specifies the table name for Service
func (Service) TableName() string {
	return "services"
}

// TableName specifies the table name for ServiceConsumable
func (ServiceConsumable) TableName() string {
	return "service_consumables"
}
