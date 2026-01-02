package models

import (
	"time"

	"gorm.io/gorm"
)

// Address - Müşteri adresleri
type Address struct {
	ID uint `gorm:"primaryKey" json:"id"`

	// Customer ilişkisi
	CustomerID uint     `gorm:"not null;index" json:"customerId"`
	Customer   Customer `gorm:"foreignKey:CustomerID;constraint:OnUpdate:CASCADE,OnDelete:CASCADE;" json:"customer,omitempty"`

	FirstName string `gorm:"type:varchar(100);not null" json:"firstName"`
	LastName  string `gorm:"type:varchar(100);not null" json:"lastName"`

	Street      string `gorm:"type:varchar(255);not null" json:"street"`
	HouseNumber string `gorm:"type:varchar(20)" json:"houseNumber,omitempty"`
	PostalCode  string `gorm:"type:varchar(10);not null" json:"postalCode"`
	City        string `gorm:"type:varchar(100);not null" json:"city"`
	State       string `gorm:"type:varchar(100)" json:"state,omitempty"`
	Country     string `gorm:"type:varchar(100);not null" json:"country"`

	Phone string `gorm:"type:varchar(50)" json:"phone,omitempty"`
	Email string `gorm:"type:varchar(255)" json:"email,omitempty"`
	Notes string `gorm:"type:text" json:"notes,omitempty"`

	IsActive bool `gorm:"default:true" json:"isActive"`

	CreatedAt time.Time      `json:"createdAt"`
	UpdatedAt time.Time      `json:"updatedAt"`
	DeletedAt gorm.DeletedAt `json:"deletedAt,omitempty" gorm:"index"`
}
