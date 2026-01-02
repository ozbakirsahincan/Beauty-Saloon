package handlers

import (
	"beauty-saloon-erp/internal/dto"
	"beauty-saloon-erp/internal/middleware"
	"beauty-saloon-erp/internal/services"

	"github.com/gofiber/fiber/v2"
)

// AuthHandler handles authentication requests
type AuthHandler struct {
	authService *services.AuthService
}

// NewAuthHandler creates a new auth handler
func NewAuthHandler(authService *services.AuthService) *AuthHandler {
	return &AuthHandler{
		authService: authService,
	}
}

// Register handles user registration
func (h *AuthHandler) Register(c *fiber.Ctx) error {
	var req dto.RegisterRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"success": false,
			"error":   "Invalid request body",
		})
	}

	// Create user
	user, err := h.authService.Register(req)
	if err != nil {
		return c.Status(400).JSON(fiber.Map{
			"success": false,
			"error":   err.Error(),
		})
	}

	// Generate token
	token, err := h.authService.GenerateToken(user)
	if err != nil {
		return c.Status(500).JSON(fiber.Map{
			"success": false,
			"error":   "Failed to generate token",
		})
	}

	return c.Status(201).JSON(fiber.Map{
		"success": true,
		"data": dto.AuthResponse{
			Token: token,
			User: dto.UserDTO{
				ID:        user.ID,
				UUID:      user.UUID,
				Email:     user.Email,
				FirstName: user.FirstName,
				LastName:  user.LastName,
				Phone:     user.Phone,
				Role:      string(user.Role),
				Active:    user.Active,
			},
		},
	})
}

// Login handles user login
func (h *AuthHandler) Login(c *fiber.Ctx) error {
	var req dto.LoginRequest
	if err := c.BodyParser(&req); err != nil {
		return c.Status(400).JSON(fiber.Map{
			"success": false,
			"error":   "Invalid request body",
		})
	}

	// Authenticate
	user, token, err := h.authService.Login(req.Email, req.Password)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{
			"success": false,
			"error":   err.Error(),
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data": dto.AuthResponse{
			Token: token,
			User: dto.UserDTO{
				ID:        user.ID,
				UUID:      user.UUID,
				Email:     user.Email,
				FirstName: user.FirstName,
				LastName:  user.LastName,
				Phone:     user.Phone,
				Role:      string(user.Role),
				Active:    user.Active,
			},
		},
	})
}

// GetMe returns the currently authenticated user
func (h *AuthHandler) GetMe(c *fiber.Ctx) error {
	userID, err := middleware.GetUserIDFromContext(c)
	if err != nil {
		return c.Status(401).JSON(fiber.Map{
			"success": false,
			"error":   "Unauthorized",
		})
	}

	user, err := h.authService.GetUserByID(userID)
	if err != nil {
		return c.Status(404).JSON(fiber.Map{
			"success": false,
			"error":   "User not found",
		})
	}

	return c.JSON(fiber.Map{
		"success": true,
		"data": dto.UserDTO{
			ID:        user.ID,
			UUID:      user.UUID,
			Email:     user.Email,
			FirstName: user.FirstName,
			LastName:  user.LastName,
			Phone:     user.Phone,
			Role:      string(user.Role),
			Active:    user.Active,
		},
	})
}
