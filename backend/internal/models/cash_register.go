package models

import (
	"time"

	"github.com/shopspring/decimal"
)

// RegisterStatus represents the status of a cash register
type RegisterStatus string

const (
	RegisterOpen   RegisterStatus = "open"
	RegisterClosed RegisterStatus = "closed"
)

// CashRegister represents daily cash register operations
type CashRegister struct {
	ID             uint            `gorm:"primaryKey" json:"id"`
	StaffID        uint            `gorm:"not null;index" json:"staff_id"`
	OpeningAmount  decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"opening_amount"`
	ClosingAmount  decimal.Decimal `gorm:"type:decimal(10,2)" json:"closing_amount,omitempty"`
	ExpectedAmount decimal.Decimal `gorm:"type:decimal(10,2)" json:"expected_amount,omitempty"`
	Difference     decimal.Decimal `gorm:"type:decimal(10,2)" json:"difference,omitempty"`
	OpeningTime    time.Time       `gorm:"not null;index" json:"opening_time"`
	ClosingTime    *time.Time      `json:"closing_time,omitempty"`
	Status         RegisterStatus  `gorm:"size:20;not null;default:'open'" json:"status"`
	Notes          string          `gorm:"type:text" json:"notes"`
	CreatedAt      time.Time       `json:"created_at"`
	UpdatedAt      time.Time       `json:"updated_at"`
	Staff          User            `gorm:"foreignKey:StaffID" json:"staff,omitempty"`
}

// TableName specifies the table name for CashRegister
func (CashRegister) TableName() string {
	return "cash_registers"
}
