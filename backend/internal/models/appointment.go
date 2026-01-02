package models

import (
	"time"

	"github.com/shopspring/decimal"
)

// AppointmentStatus represents the status of an appointment
type AppointmentStatus string

const (
	StatusPending   AppointmentStatus = "pending"
	StatusConfirmed AppointmentStatus = "confirmed"
	StatusInProgress AppointmentStatus = "in_progress"
	StatusCompleted AppointmentStatus = "completed"
	StatusCancelled AppointmentStatus = "cancelled"
)

// Appointment represents a client appointment
type Appointment struct {
	ID             uint                `gorm:"primaryKey" json:"id"`
	UUID           string              `gorm:"uniqueIndex;size:36" json:"uuid"`
	ClientID       uint                `gorm:"not null;index" json:"client_id"`
	StaffID        uint                `gorm:"not null;index" json:"staff_id"`
	StartTime      time.Time           `gorm:"not null;index" json:"start_time"`
	EndTime        time.Time           `gorm:"not null" json:"end_time"`
	Status         AppointmentStatus   `gorm:"size:20;not null;default:'pending'" json:"status"`
	Notes          string              `gorm:"type:text" json:"notes"`
	CreatedAt      time.Time           `json:"created_at"`
	UpdatedAt      time.Time           `json:"updated_at"`
	Client         User                `gorm:"foreignKey:ClientID" json:"client,omitempty"`
	Staff          User                `gorm:"foreignKey:StaffID" json:"staff,omitempty"`
	Services       []AppointmentService `gorm:"foreignKey:AppointmentID" json:"appointment_services,omitempty"`
}

// AppointmentService links an appointment to its services
type AppointmentService struct {
	ID            uint        `gorm:"primaryKey" json:"id"`
	AppointmentID uint        `gorm:"not null;index" json:"appointment_id"`
	ServiceID     uint        `gorm:"not null;index" json:"service_id"`
	Price         decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"price"`
	CreatedAt     time.Time   `json:"created_at"`
	Appointment   Appointment `gorm:"foreignKey:AppointmentID" json:"-"`
	Service       Service     `gorm:"foreignKey:ServiceID" json:"service,omitempty"`
}

// TableName specifies the table name for Appointment
func (Appointment) TableName() string {
	return "appointments"
}

// TableName specifies the table name for AppointmentService
func (AppointmentService) TableName() string {
	return "appointment_services"
}
