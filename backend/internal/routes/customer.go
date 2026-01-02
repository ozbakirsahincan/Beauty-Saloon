package routes

import (
	"beauty-saloon-erp/internal/config"
	"beauty-saloon-erp/internal/handlers"
	"beauty-saloon-erp/internal/middleware"

	"github.com/gofiber/fiber/v2"
)

// SetupCustomerRoutes configures customer-facing routes
func SetupCustomerRoutes(app *fiber.App, customerAuthHandler *handlers.CustomerAuthHandler, cfg *config.Config) {
	// Public routes
	customer := app.Group("/api/v1/customer")
	{
		// Auth routes
		customer.Post("/register", customerAuthHandler.Register)
		customer.Post("/login", customerAuthHandler.Login)

		// Protected routes
		auth := customer.Group("/", middleware.CustomerJWTProtected(cfg))
		{
			auth.Get("me", customerAuthHandler.GetMe)
			auth.Put("profile", customerAuthHandler.UpdateProfile)
		}
	}
}
