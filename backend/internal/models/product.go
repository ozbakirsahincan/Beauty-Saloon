package models

import (
	"fmt"
	"time"

	"github.com/shopspring/decimal"
	"gorm.io/gorm"
)

// ProductType - Ürün türleri
type ProductType string

const (
	ProductTypePhysical  ProductType = "physical"  // Fiziksel ürün (satılabilir)
	ProductTypeService   ProductType = "service"   // Hizmet (bakım, masaj vb.)
	ProductTypeConsumable ProductType = "consumable" // Sarf malzeme (iç kullanım)
	ProductTypeDigital   ProductType = "digital"   // Dijital ürün
	ProductTypeBundle    ProductType = "bundle"    // Paket ürün
)

// Product - E-ticaret + Maliyet Muhasebesi entegrasyonlu ürün modeli
type Product struct {
	ID        uint   `gorm:"primaryKey" json:"id"`
	ProductSKU string `gorm:"uniqueIndex;size:50;not null" json:"productSku"` // BEN001, SER001
	Barcode   string `gorm:"size:50;index" json:"barcode,omitempty"`

	// Temel bilgiler
	Name             string     `gorm:"size:255;not null" json:"name"`
	NameDE          string     `gorm:"size:255" json:"nameDe,omitempty"`          // Almanca ad
	NameTR          string     `gorm:"size:255" json:"nameTr,omitempty"`          // Türkçe ad
	ShortDesc       string     `gorm:"type:varchar(500)" json:"shortDesc,omitempty"`
	Description     string     `gorm:"type:text" json:"description,omitempty"`
	DescriptionDE   string     `gorm:"type:text" json:"descriptionDe,omitempty"`
	DescriptionTR   string     `gorm:"type:text" json:"descriptionTr,omitempty"`

	// Ürün türü ve kategori
	ProductType      ProductType `gorm:"type:varchar(20);not null;default:'physical'" json:"productType"`
	CategoryID       *uint       `json:"categoryId,omitempty"`
	Category         *Category   `gorm:"foreignKey:CategoryID" json:"category,omitempty"`
	ConsumableID     *uint       `json:"consumableId,omitempty"`      // Sarf malzeme bağlantısı
	Consumable       *Consumable `gorm:"foreignKey:ConsumableID" json:"consumable,omitempty"`

	// E-ticaret fiyatları (Avro, cent cinsinden değil decimal kullanıyoruz)
	PriceNet         decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"priceNet"`         // Satış fiyatı (haftarası)
	PriceGross       decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"priceGross"`       // Brüt satış fiyatı
	PriceWeekend     decimal.Decimal `gorm:"type:decimal(10,2)" json:"priceWeekend,omitempty"`     // Hafta sonu fiyatı
	ComparePriceNet  decimal.Decimal `gorm:"type:decimal(10,2)" json:"comparePriceNet,omitempty"`  // Karşılaştırma fiyatı (eski fiyat)

	// Maliyet muhasebesi
	PurchasePrice    decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"purchasePrice"`    // Alış fiyatı (maliyet)
	CostPrice        decimal.Decimal `gorm:"type:decimal(10,2)" json:"costPrice,omitempty"`        // Hesaplanmış maliyet (işçilik + sarf dahil)
	ProfitMargin     decimal.Decimal `gorm:"type:decimal(5,2)" json:"profitMargin,omitempty"`     // Kar marjı (%)

	// Vergi bilgileri
	TaxRate          decimal.Decimal `gorm:"type:decimal(5,2);not null;default:19.00" json:"taxRate"`    // KDV oranı (%19 veya %7)
	TaxCategoryID    *uint          `json:"taxCategoryId,omitempty"`

	// Stok yönetimi
	StockQuantity    int            `gorm:"default:0" json:"stockQuantity"`            // Mevcut stok
	MinStockLevel    int            `gorm:"default:0" json:"minStockLevel"`            // Minimum stok seviyesi
	ReorderLevel     int            `gorm:"default:0" json:"reorderLevel"`             // Sipariş seviyesi
	AllowBackorder   bool           `gorm:"default:false" json:"allowBackorder"`       // Stok yokken sipariş

	// Servis özellikleri (hizmet türü için)
	DurationMinutes  int            `json:"durationMinutes,omitempty"`  // Servis süresi (dk)
	BufferMinutes    int            `json:"bufferMinutes,omitempty"`    // Arabellek süresi
	RequiresDeposit  bool           `gorm:"default:false" json:"requiresDeposit"`   // Depozito gerekli
	DepositAmount    decimal.Decimal `gorm:"type:decimal(10,2)" json:"depositAmount,omitempty"`
	OnlineBookable   bool           `gorm:"default:true" json:"onlineBookable"`      // Online randevu alınabilir

	// Varyasyonlar (renk, boyut vb.)
	HasVariants      bool           `gorm:"default:false" json:"hasVariants"`
	VariantOptions   string         `gorm:"type:json" json:"variantOptions,omitempty"` // ["S", "M", "L"] veya ["Kırmızı", "Mavi"]
	ParentProductID  *uint          `json:"parentProductId,omitempty"`
	ParentProduct    *Product       `gorm:"foreignKey:ParentProductID" json:"parentProduct,omitempty"`

	// SEO ve medya
	Slug             string         `gorm:"size:255;uniqueIndex" json:"slug,omitempty"`
	MetaTitle        string         `gorm:"size:255" json:"metaTitle,omitempty"`
	MetaDescription  string         `gorm:"type:text" json:"metaDescription,omitempty"`
	Images           string         `gorm:"type:json" json:"images,omitempty"` // ["url1", "url2"]

	// Durum ve görünüm
	IsActive         bool           `gorm:"default:true" json:"isActive"`
	IsFeatured       bool           `gorm:"default:false" json:"isFeatured"`     // Vitrin ürünü
	IsNew            bool           `gorm:"default:false" json:"isNew"`           // Yeni ürün
	AvailableFrom    *time.Time     `json:"availableFrom,omitempty"`
	AvailableTo      *time.Time     `json:"availableTo,omitempty"`

	// Ağırlık ve boyutlar (kargo için)
	Weight           decimal.Decimal `gorm:"type:decimal(10,3)" json:"weight,omitempty"`      // kg
	Width            decimal.Decimal `gorm:"type:decimal(10,2)" json:"width,omitempty"`       // cm
	Height           decimal.Decimal `gorm:"type:decimal(10,2)" json:"height,omitempty"`      // cm
	Length           decimal.Decimal `gorm:"type:decimal(10,2)" json:"length,omitempty"`      // cm

	// Tedarikçi bilgileri
	SupplierID       *uint          `json:"supplierId,omitempty"`
	SupplierSKU      string         `gorm:"size:100" json:"supplierSku,omitempty"`
	SupplierName     string         `gorm:"size:255" json:"supplierName,omitempty"`

	// Notlar
	InternalNotes    string         `gorm:"type:text" json:"internalNotes,omitempty"`
	CustomFields     string         `gorm:"type:json" json:"customFields,omitempty"` // Esnek alanlar

	// Audit
	CreatedAt        time.Time      `json:"createdAt"`
	UpdatedAt        time.Time      `json:"updatedAt"`
	DeletedAt        gorm.DeletedAt `json:"deletedAt,omitempty" gorm:"index"`
	CreatedBy        *uint          `json:"createdBy,omitempty"`
	UpdatedBy        *uint          `json:"updatedBy,omitempty"`

	// İlişkiler
	Variants         []Product      `gorm:"foreignKey:ParentProductID" json:"variants,omitempty"`
	ServiceConsumables []ServiceConsumable `gorm:"foreignKey:ServiceID" json:"serviceConsumables,omitempty"`
}

// ProductVariant - Ürün varyasyon detayları
type ProductVariant struct {
	ID            uint           `gorm:"primaryKey" json:"id"`
	ProductID     uint           `gorm:"not null;index" json:"productId"`
	Product       Product        `gorm:"foreignKey:ProductID" json:"product,omitempty"`
	VariantName   string         `gorm:"size:100;not null" json:"variantName"` // "Kırmızı - M"
	VariantSKU    string         `gorm:"size:50;uniqueIndex" json:"variantSku"`
	PriceNet      decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"priceNet"`
	PriceGross    decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"priceGross"`
	StockQuantity int            `gorm:"default:0" json:"stockQuantity"`
	IsActive      bool           `gorm:"default:true" json:"isActive"`

	CreatedAt     time.Time      `json:"createdAt"`
	UpdatedAt     time.Time      `json:"updatedAt"`
}

// ProductPricing - Fiyat listeleri (müşteri gruplarına özel)
type ProductPricing struct {
	ID           uint           `gorm:"primaryKey" json:"id"`
	ProductID    uint           `gorm:"not null;index" json:"productId"`
	Product      Product        `gorm:"foreignKey:ProductID" json:"product,omitempty"`
	PriceGroup   string         `gorm:"size:20;not null" json:"priceGroup"` // VIP, WHOLESALE
	PriceNet     decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"priceNet"`
	PriceGross   decimal.Decimal `gorm:"type:decimal(10,2);not null" json:"priceGross"`
	MinQuantity  int            `gorm:"default:1" json:"minQuantity"`
	IsActive     bool           `gorm:"default:true" json:"isActive"`

	CreatedAt    time.Time      `json:"createdAt"`
	UpdatedAt    time.Time      `json:"updatedAt"`
}

// ProductReview - Ürün yorumları
type ProductReview struct {
	ID           uint           `gorm:"primaryKey" json:"id"`
	ProductID    uint           `gorm:"not null;index" json:"productId"`
	Product      Product        `gorm:"foreignKey:ProductID" json:"product,omitempty"`
	CustomerID   uint           `gorm:"not null;index" json:"customerId"`
	Customer     Customer       `gorm:"foreignKey:CustomerID" json:"customer,omitempty"`

	Rating       int            `gorm:"not null" json:"rating"` // 1-5
	Title        string         `gorm:"size:255" json:"title,omitempty"`
	Review       string         `gorm:"type:text" json:"review,omitempty"`
	IsVerified   bool           `gorm:"default:false" json:"isVerified"` // Onaylanmış satın alma
	IsApproved   bool           `gorm:"default:false" json:"isApproved"` // Admin onayı

	CreatedAt    time.Time      `json:"createdAt"`
	UpdatedAt    time.Time      `json:"updatedAt"`
}

// BeforeCreate - SKU otomatik oluştur
func (p *Product) BeforeCreate(tx *gorm.DB) error {
	if p.ProductSKU == "" {
		prefix := "PRO"
		switch p.ProductType {
		case ProductTypeService:
			prefix = "SER"
		case ProductTypeConsumable:
			prefix = "CON"
		case ProductTypeDigital:
			prefix = "DIG"
		case ProductTypeBundle:
			prefix = "BUN"
		}

		var count int64
		tx.Model(&Product{}).Where("product_type = ?", p.ProductType).Count(&count)
		p.ProductSKU = fmt.Sprintf("%s%06d", prefix, count+1)
	}

	// Otomatik slug oluştur
	if p.Slug == "" && p.Name != "" {
		p.Slug = generateSlug(p.Name)
	}

	return nil
}

// CalculateCostPrice - Toplam maliyeti hesapla (alış + işçilik + sarf malzeme)
func (p *Product) CalculateCostPrice() decimal.Decimal {
	cost := p.PurchasePrice

	// Servis ise sarf malzemeleri ekle
	if p.ProductType == ProductTypeService && len(p.ServiceConsumables) > 0 {
		for _, sc := range p.ServiceConsumables {
			// Consumable struct'ı boş değilse
			if sc.Consumable.ID != 0 {
				consumableCost := sc.Consumable.PurchasePrice.Mul(sc.Quantity)
				cost = cost.Add(consumableCost)
			}
		}
	}

	return cost
}

// CalculateProfitMargin - Kar marjını hesapla
func (p *Product) CalculateProfitMargin() decimal.Decimal {
	if p.PriceNet.IsZero() {
		return decimal.Zero
	}

	cost := p.CostPrice
	if cost.IsZero() {
		cost = p.CalculateCostPrice()
	}

	profit := p.PriceNet.Sub(cost)
	margin := profit.Div(p.PriceNet).Mul(decimal.NewFromInt(100))

	return margin
}

// IsInStock - Stok kontrolü
func (p *Product) IsInStock() bool {
	if p.AllowBackorder {
		return true
	}
	return p.StockQuantity > 0
}

// GetActivePrice - Aktif fiyatı getir (hafta sonu kontrolü)
func (p *Product) GetActivePrice() decimal.Decimal {
	now := time.Now()
	isWeekend := now.Weekday() == time.Saturday || now.Weekday() == time.Sunday

	if isWeekend && !p.PriceWeekend.IsZero() {
		return p.PriceWeekend
	}
	return p.PriceNet
}

// generateSlug - URL'de kullanılacak slug oluştur
func generateSlug(name string) string {
	// Basit slug oluşturma - gerçek projede daha gelişmiş olabilir
	slug := name
	// Türkçe karakterleri dönüştür
	// ... (basitlik için atlandı)
	return slug
}
