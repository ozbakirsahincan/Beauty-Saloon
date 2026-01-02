package routes

import (
	"beauty-saloon-erp/internal/config"
	"beauty-saloon-erp/internal/handlers"
	"beauty-saloon-erp/internal/middleware"

	"github.com/gofiber/fiber/v2"
)

// SetupAdminRoutes configures admin/staff authentication routes
func SetupAdminRoutes(app *fiber.App, authHandler *handlers.AuthHandler, cfg *config.Config) {
	// Admin/Staff auth routes (using User table)
	admin := app.Group("/api/v1/admin")
	{
		// Auth routes
		admin.Post("/login", authHandler.Login)

		// Protected routes - require admin/staff role
		auth := admin.Group("/", middleware.JWTProtected(cfg), middleware.RequireRole("admin", "supervisor", "clerk"))
		{
			auth.Get("me", authHandler.GetMe)
		}
	}
}
