package routes

import (
	"beauty-saloon-erp/internal/config"
	"beauty-saloon-erp/internal/handlers"
	"beauty-saloon-erp/internal/middleware"

	"github.com/gofiber/fiber/v2"
)

// SetupAuthRoutes configures authentication routes
func SetupAuthRoutes(app *fiber.App, authHandler *handlers.AuthHandler, cfg *config.Config) {
	// Public routes
	auth := app.Group("/api/v1/auth")
	{
		auth.Post("/register", authHandler.Register)
		auth.Post("/login", authHandler.Login)

		// Protected routes
		auth.Get("/me", middleware.JWTProtected(cfg), authHandler.GetMe)
	}
}
