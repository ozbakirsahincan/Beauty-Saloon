package middleware

import (
	"strings"

	"beauty-saloon-erp/internal/config"

	"github.com/gofiber/fiber/v2"
	jwtware "github.com/gofiber/jwt/v3"
	"github.com/golang-jwt/jwt/v5"
)

// JWTClaims represents the JWT claims for admin/staff
type JWTClaims struct {
	UserID uint   `json:"user_id"`
	Email  string `json:"email"`
	Role   string `json:"role"`
	jwt.RegisteredClaims
}

// CustomerJWTClaims represents the JWT claims for customers
type CustomerJWTClaims struct {
	CustomerID   uint   `json:"customer_id"`
	Email        string `json:"email"`
	CustomerCode string `json:"customer_code"`
	jwt.RegisteredClaims
}

// JWTProtected creates a JWT authentication middleware for admin/staff
func JWTProtected(cfg *config.Config) fiber.Handler {
	return jwtware.New(jwtware.Config{
		SigningKey:   []byte(cfg.JWTSecret),
		ErrorHandler: jwtError,
		ContextKey:   "user",
	})
}

// CustomerJWTProtected creates a JWT authentication middleware for customers
func CustomerJWTProtected(cfg *config.Config) fiber.Handler {
	return jwtware.New(jwtware.Config{
		SigningKey:   []byte(cfg.JWTSecret),
		ErrorHandler: jwtError,
		ContextKey:   "customer",
	})
}

// jwtError handles JWT errors
func jwtError(c *fiber.Ctx, err error) error {
	if err.Error() == "Missing or malformed JWT" {
		return c.Status(400).JSON(fiber.Map{
			"success": false,
			"error":   "Missing or malformed JWT",
		})
	}
	return c.Status(401).JSON(fiber.Map{
		"success": false,
		"error":   "Unauthorized",
	})
}

// RequireRole checks if the user has the required role
func RequireRole(allowedRoles ...string) fiber.Handler {
	return func(c *fiber.Ctx) error {
		user := c.Locals("user")
		if user == nil {
			return c.Status(401).JSON(fiber.Map{
				"success": false,
				"error":   "Unauthorized",
			})
		}

		token := user.(*jwt.Token)
		claims := token.Claims.(jwt.MapClaims)
		userRole := claims["role"].(string)

		for _, role := range allowedRoles {
			if strings.EqualFold(userRole, role) {
				return c.Next()
			}
		}

		return c.Status(403).JSON(fiber.Map{
			"success": false,
			"error":   "Forbidden - insufficient permissions",
		})
	}
}

// GetUserIDFromContext extracts user ID from the JWT context (admin/staff)
func GetUserIDFromContext(c *fiber.Ctx) (uint, error) {
	user := c.Locals("user")
	if user == nil {
		return 0, fiber.ErrUnauthorized
	}

	token := user.(*jwt.Token)
	claims := token.Claims.(jwt.MapClaims)
	userID := uint(claims["user_id"].(float64))

	return userID, nil
}

// GetCustomerIDFromContext extracts customer ID from the JWT context
func GetCustomerIDFromContext(c *fiber.Ctx) (uint, error) {
	customer := c.Locals("customer")
	if customer == nil {
		return 0, fiber.ErrUnauthorized
	}

	token := customer.(*jwt.Token)
	claims := token.Claims.(jwt.MapClaims)
	customerID := uint(claims["customer_id"].(float64))

	return customerID, nil
}

// GetUserRoleFromContext extracts user role from the JWT context
func GetUserRoleFromContext(c *fiber.Ctx) (string, error) {
	user := c.Locals("user")
	if user == nil {
		return "", fiber.ErrUnauthorized
	}

	token := user.(*jwt.Token)
	claims := token.Claims.(jwt.MapClaims)
	role := claims["role"].(string)

	return role, nil
}
