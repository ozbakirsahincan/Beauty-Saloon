package handlers

import (
	"beauty-saloon-erp/internal/dto"
	"beauty-saloon-erp/internal/middleware"
	"beauty-saloon-erp/internal/services"

	"github.com/gofiber/fiber/v2"
)

// CustomerAuthHandler handles customer authentication requests
type CustomerAuthHandler struct {
	customerAuthService *services.CustomerAuthService
}

// NewCustomerAuthHandler creates a new customer auth handler
func NewCustomerAuthHandler(customerAuthService *services.CustomerAuthService) *CustomerAuthHandler {
	return &CustomerAuthHandler{
		customerAuthService: customerAuthService,
	}
}

// Register handles customer registration
func (h *CustomerAuthHandler) Register(c *fiber.Ctx) error {
	var req dto.CustomerRegisterRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"success": false,
			"error":   "Invalid request body",
		})
	}

	// Validate terms acceptance
	if !req.AcceptTerms || !req.AcceptPrivacy {
		return c.Status(400).JSON(fiber.Map{
			"success": false,
			"error":   "You must accept terms and privacy policy",
		})
	}

	// Create customer
	customer, err := h.customerAuthService.Register(req)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"success": false,
			"error":   err.Error(),
		})
	}

	// Generate token
	token, err := h.customerAuthService.GenerateToken(customer)
	if err != nil {
		return c.Status(500).JSON(fiber.Map{
			"success": false,
			"error":   "Failed to generate token",
		})
	}

	return c.Status(201).JSON(fiber.Map{
		"success": true,
		"data": dto.CustomerAuthResponse{
			Token: token,
			Customer: dto.CustomerResponse{
				ID:           customer.ID,
				CustomerCode: customer.CustomerCode,
				Email:        customer.LoginEmail,
				FirstName:    "", // Will be parsed from ContactPerson
				LastName:     "",
				Phone:        customer.Phone,
				IsActive:     customer.IsActive,
			},
		},
	})
}

// Login handles customer login
func (h *CustomerAuthHandler) Login(c *fiber.Ctx) error {
	var req dto.CustomerLoginRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"success": false,
			"error":   "Invalid request body",
		})
	}

	// Authenticate
	customer, token, err := h.customerAuthService.Login(req.Email, req.Password)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{
			"success": false,
			"error":   err.Error(),
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data": dto.CustomerAuthResponse{
			Token: token,
			Customer: dto.CustomerResponse{
				ID:           customer.ID,
				CustomerCode: customer.CustomerCode,
				Email:        customer.LoginEmail,
				FirstName:    "", // Will be parsed from ContactPerson
				LastName:     "",
				Phone:        customer.Phone,
				IsActive:     customer.IsActive,
			},
		},
	})
}

// GetMe returns the currently authenticated customer
func (h *CustomerAuthHandler) GetMe(c *fiber.Ctx) error {
	customerID, err := middleware.GetCustomerIDFromContext(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{
			"success": false,
			"error":   "Unauthorized",
		})
	}

	customer, err := h.customerAuthService.GetCustomerByID(customerID)
	if err != nil {
		return c.Status(404).JSON(fiber.Map{
			"success": false,
			"error":   "Customer not found",
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data": dto.CustomerResponse{
			ID:           customer.ID,
			CustomerCode: customer.CustomerCode,
			Email:        customer.LoginEmail,
			FirstName:    "",
			LastName:     "",
			Phone:        customer.Phone,
			IsActive:     customer.IsActive,
		},
	})
}

// UpdateProfile handles customer profile update
func (h *CustomerAuthHandler) UpdateProfile(c *fiber.Ctx) error {
	customerID, err := middleware.GetCustomerIDFromContext(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{
			"success": false,
			"error":   "Unauthorized",
		})
	}

	var req dto.CustomerUpdateRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"success": false,
			"error":   "Invalid request body",
		})
	}

	customer, err := h.customerAuthService.UpdateCustomer(customerID, req)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"success": false,
			"error":   err.Error(),
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data": dto.CustomerResponse{
			ID:           customer.ID,
			CustomerCode: customer.CustomerCode,
			Email:        customer.LoginEmail,
			FirstName:    "",
			LastName:     "",
			Phone:        customer.Phone,
			IsActive:     customer.IsActive,
		},
	})
}
