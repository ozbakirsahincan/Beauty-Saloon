package dto

// ========================
// CUSTOMER DTOs
// ========================

// CustomerRegisterRequest - Müşteri kayıt isteği
type CustomerRegisterRequest struct {
	FirstName        string `json:"first_name" validate:"required"`
	LastName         string `json:"last_name" validate:"required"`
	Email            string `json:"email" validate:"required,email"`
	Password         string `json:"password" validate:"required,min=8"`
	Phone            string `json:"phone"`
	DateOfBirth      string `json:"date_of_birth,omitempty"` // YYYY-MM-DD
	AcceptTerms      bool   `json:"accept_terms" validate:"required"`
	AcceptPrivacy    bool   `json:"accept_privacy" validate:"required"`
}

// CustomerLoginRequest - Müşteri giriş isteği
type CustomerLoginRequest struct {
	Email    string `json:"email" validate:"required,email"`
	Password string `json:"password" validate:"required"`
}

// CustomerResponse - Müşteri yanıt
type CustomerResponse struct {
	ID           uint   `json:"id"`
	CustomerCode string `json:"customer_code"`
	Email        string `json:"email"`
	FirstName    string `json:"first_name"`
	LastName     string `json:"last_name"`
	Phone        string `json:"phone"`
	IsActive     bool   `json:"is_active"`
}

// CustomerAuthResponse - Müşteri giriş yanıt
type CustomerAuthResponse struct {
	Token   string          `json:"token"`
	Customer CustomerResponse `json:"customer"`
}

// CustomerUpdateRequest - Müşteri güncelleme
type CustomerUpdateRequest struct {
	FirstName *string `json:"first_name,omitempty"`
	LastName  *string `json:"last_name,omitempty"`
	Phone     *string `json:"phone,omitempty"`
}

// AddressCreateRequest - Adres oluşturma
type AddressCreateRequest struct {
	FirstName   string `json:"first_name" validate:"required"`
	LastName    string `json:"last_name" validate:"required"`
	Street      string `json:"street" validate:"required"`
	HouseNumber string `json:"house_number,omitempty"`
	PostalCode  string `json:"postal_code" validate:"required"`
	City        string `json:"city" validate:"required"`
	State       string `json:"state,omitempty"`
	Country     string `json:"country" validate:"required"`
	Phone       string `json:"phone,omitempty"`
	Email       string `json:"email,omitempty"`
	IsDefault   bool   `json:"is_default"`
}

// AddressUpdateRequest - Adres güncelleme
type AddressUpdateRequest struct {
	FirstName   *string `json:"first_name,omitempty"`
	LastName    *string `json:"last_name,omitempty"`
	Street      *string `json:"street,omitempty"`
	HouseNumber *string `json:"house_number,omitempty"`
	PostalCode  *string `json:"postal_code,omitempty"`
	City        *string `json:"city,omitempty"`
	State       *string `json:"state,omitempty"`
	Country     *string `json:"country,omitempty"`
	Phone       *string `json:"phone,omitempty"`
	Email       *string `json:"email,omitempty"`
}
