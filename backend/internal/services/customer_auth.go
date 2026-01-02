package services

import (
	"beauty-saloon-erp/internal/config"
	"beauty-saloon-erp/internal/dto"
	"beauty-saloon-erp/internal/models"
	"beauty-saloon-erp/pkg/database"
	"errors"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"golang.org/x/crypto/bcrypt"
)

// CustomerAuthService handles customer authentication
type CustomerAuthService struct {
	cfg *config.Config
}

// NewCustomerAuthService creates a new customer auth service
func NewCustomerAuthService(cfg *config.Config) *CustomerAuthService {
	return &CustomerAuthService{cfg: cfg}
}

// CustomerJWTClaims represents JWT claims for customers
type CustomerJWTClaims struct {
	CustomerID uint   `json:"customer_id"`
	Email      string `json:"email"`
	CustomerCode string `json:"customer_code"`
	jwt.RegisteredClaims
}

// Register creates a new customer
func (s *CustomerAuthService) Register(req dto.CustomerRegisterRequest) (*models.Customer, error) {
	// Check if email already exists
	var existingCustomer models.Customer
	if err := database.DB.Where("login_email = ?", req.Email).First(&existingCustomer).Error; err == nil {
		return nil, errors.New("email already registered")
	}

	// Hash password
	hashedPassword, err := bcrypt.GenerateFromPassword([]byte(req.Password), bcrypt.DefaultCost)
	if err != nil {
		return nil, err
	}

	// Create customer
	customer := &models.Customer{
		ContactPerson:    req.FirstName + " " + req.LastName,
		LoginEmail:       req.Email,
		Password:         string(hashedPassword),
		Phone:            req.Phone,
		Country:          "Deutschland",
		PriceGroup:       "STANDARD",
		IsActive:         true,
		RegistrationDate: time.Now(),
	}

	if err := database.DB.Create(customer).Error; err != nil {
		return nil, err
	}

	return customer, nil
}

// Login authenticates a customer
func (s *CustomerAuthService) Login(email, password string) (*models.Customer, string, error) {
	// Find customer by login email
	var customer models.Customer
	if err := database.DB.Where("login_email = ?", email).First(&customer).Error; err != nil {
		return nil, "", errors.New("invalid credentials")
	}

	// Check if customer is active
	if !customer.IsActive {
		return nil, "", errors.New("account is inactive")
	}

	// Verify password
	if err := bcrypt.CompareHashAndPassword([]byte(customer.Password), []byte(password)); err != nil {
		return nil, "", errors.New("invalid credentials")
	}

	// Generate JWT token
	token, err := s.GenerateToken(&customer)
	if err != nil {
		return nil, "", err
	}

	return &customer, token, nil
}

// GenerateToken generates a JWT token for a customer
func (s *CustomerAuthService) GenerateToken(customer *models.Customer) (string, error) {
	claims := CustomerJWTClaims{
		CustomerID:   customer.ID,
		Email:        customer.LoginEmail,
		CustomerCode: customer.CustomerCode,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(s.cfg.JWTExpiration)),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(s.cfg.JWTSecret))
}

// GetCustomerByID retrieves a customer by ID
func (s *CustomerAuthService) GetCustomerByID(customerID uint) (*models.Customer, error) {
	var customer models.Customer
	if err := database.DB.First(&customer, customerID).Error; err != nil {
		return nil, err
	}
	return &customer, nil
}

// GetCustomerByEmail retrieves a customer by email
func (s *CustomerAuthService) GetCustomerByEmail(email string) (*models.Customer, error) {
	var customer models.Customer
	if err := database.DB.Where("login_email = ?", email).First(&customer).Error; err != nil {
		return nil, err
	}
	return &customer, nil
}

// UpdateCustomer updates customer information
func (s *CustomerAuthService) UpdateCustomer(customerID uint, req dto.CustomerUpdateRequest) (*models.Customer, error) {
	var customer models.Customer
	if err := database.DB.First(&customer, customerID).Error; err != nil {
		return nil, err
	}

	// Update fields
	if req.FirstName != nil || req.LastName != nil {
		if req.FirstName != nil && req.LastName != nil {
			customer.ContactPerson = *req.FirstName + " " + *req.LastName
		}
	}
	if req.Phone != nil {
		customer.Phone = *req.Phone
	}

	if err := database.DB.Save(&customer).Error; err != nil {
		return nil, err
	}

	return &customer, nil
}
