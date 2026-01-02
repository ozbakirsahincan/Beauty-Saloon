package models

import (
	"fmt"
	"time"

	"gorm.io/gorm"
)

type Customer struct {
	ID            uint   `json:"id" gorm:"primaryKey"`
	CustomerCode  string `json:"customerCode" gorm:"uniqueIndex;size:50"`
	ContactPerson string `json:"contactPerson" gorm:"size:100"`
	Email         string `json:"email" gorm:"size:100;index"`
	Phone         string `json:"phone" gorm:"size:20"`
	Mobile        string `json:"mobile" gorm:"size:20"`
	Address       string `json:"address" gorm:"type:text"`
	City          string `json:"city" gorm:"size:50"`
	District      string `json:"district" gorm:"size:50"`
	PostalCode    string `json:"postalCode" gorm:"size:10"`
	Country       string `json:"country" gorm:"size:50;default:'Deutschland'"`
	Website       string `json:"website" gorm:"size:200"`
	DiscountRate  int    `json:"discountRate" gorm:"default:0"`                // Genel indirim yüzdesi
	PriceGroup    string `json:"priceGroup" gorm:"size:20;default:'STANDARD'"` // STANDARD, VIP, WHOLESALE
	Notes         string `json:"notes" gorm:"type:text"`

	// Login bilgileri
	LoginEmail string `json:"loginEmail" gorm:"size:100;index"`
	Password   string `json:"password" gorm:"size:255"`

	IsActive         bool           `json:"isActive" gorm:"default:true"`
	RegistrationDate time.Time      `json:"registrationDate"`
	LastOrderDate    *time.Time     `json:"lastOrderDate"`
	TotalOrderCount  int            `json:"totalOrderCount" gorm:"default:0"`
	TotalOrderAmount int            `json:"totalOrderAmount" gorm:"default:0"` // Toplam sipariş tutarı (cent)
	CreatedBy        *uint          `json:"createdBy"`
	UpdatedBy        *uint          `json:"updatedBy"`
	CreatedAt        time.Time      `json:"createdAt"`
	UpdatedAt        time.Time      `json:"updatedAt"`
	DeletedAt        gorm.DeletedAt `json:"deletedAt,omitempty" gorm:"index"`

	// İlişkiler

	Addresses []Address `json:"addresses,omitempty" gorm:"foreignKey:CustomerID"`
}

// BeforeCreate - Müşteri kodu otomatik oluştur
func (c *Customer) BeforeCreate(tx *gorm.DB) error {
	if c.CustomerCode == "" {
		var count int64
		tx.Model(&Customer{}).Count(&count)
		c.CustomerCode = fmt.Sprintf("CUST%06d", count+1)
	}
	return nil
}
