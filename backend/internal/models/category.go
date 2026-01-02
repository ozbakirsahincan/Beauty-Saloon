package models

// Category represents a 3-tier category hierarchy
type Category struct {
	ID           uint        `gorm:"primaryKey" json:"id"`
	Name         string      `gorm:"size:100;not null" json:"name"`
	Description  string      `gorm:"type:text" json:"description"`
	ParentID     *uint       `gorm:"index" json:"parent_id"`
	Level        int         `gorm:"not null;default:1" json:"level"`
	Path         string      `gorm:"size:500" json:"path"`
	Active       bool        `gorm:"default:true" json:"active"`
	DisplayOrder int         `gorm:"default:0" json:"display_order"`
	CreatedAt    string      `json:"created_at"`
	UpdatedAt    string      `json:"updated_at"`
	Parent       *Category   `gorm:"foreignKey:ParentID" json:"parent,omitempty"`
	Children     []Category  `gorm:"foreignKey:ParentID" json:"children,omitempty"`
	Services     []Service   `gorm:"foreignKey:CategoryID" json:"services,omitempty"`
}

// TableName specifies the table name for Category
func (Category) TableName() string {
	return "categories"
}
