package models

import (
	"time"
)

// AuditLog represents an audit trail entry
type AuditLog struct {
	ID         uint      `gorm:"primaryKey" json:"id"`
	EntityType string    `gorm:"size:50;not null;index" json:"entity_type"`
	EntityID   uint      `gorm:"not null;index" json:"entity_id"`
	Action     string    `gorm:"size:50;not null;index" json:"action"`
	OldValue   string    `gorm:"type:text" json:"old_value,omitempty"`
	NewValue   string    `gorm:"type:text" json:"new_value,omitempty"`
	UserID     uint      `gorm:"not null;index" json:"user_id"`
	IPAddress  string    `gorm:"size:45" json:"ip_address,omitempty"`
	UserAgent  string    `gorm:"size:500" json:"user_agent,omitempty"`
	CreatedAt  time.Time `gorm:"not null;index" json:"created_at"`
	User       User      `gorm:"foreignKey:UserID" json:"user,omitempty"`
}

// TableName specifies the table name for AuditLog
func (AuditLog) TableName() string {
	return "audit_logs"
}
