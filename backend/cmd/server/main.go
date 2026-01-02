package main

import (
	"beauty-saloon-erp/internal/config"
	"beauty-saloon-erp/internal/handlers"
	_ "beauty-saloon-erp/internal/middleware"
	"beauty-saloon-erp/internal/models"
	"beauty-saloon-erp/internal/routes"
	"beauty-saloon-erp/internal/services"
	"beauty-saloon-erp/pkg/database"
	"log"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/gofiber/fiber/v2/middleware/recover"
)

func main() {
	// Load configuration
	cfg := config.LoadConfig()

	// Connect to database
	if err := database.InitDB(cfg); err != nil {
		log.Fatal("Failed to connect to database:", err)
	}
	defer database.CloseDB()

	// Auto-migrate database models
	if err := database.DB.AutoMigrate(
		// Auth & User Management
		&models.User{},
		// Product & Service Catalog
		&models.Category{},
		&models.Product{},
		&models.ProductVariant{},
		&models.ProductPricing{},
		&models.ProductReview{},
		&models.Service{},
		&models.ServiceConsumable{},
		&models.Consumable{},
		// Customer Management
		&models.Customer{},
		&models.Address{},
		// Orders & Appointments
		&models.Appointment{},
		&models.AppointmentService{},
		&models.Sale{},
		&models.SaleItem{},
		&models.Payment{},
		// Invoicing (German System)
		&models.Invoice{},
		&models.InvoiceItem{},
		&models.VATBreakdown{},
		&models.TaxCategory{},
		&models.InvoiceSequence{},
		// Cash Management
		&models.CashRegister{},
		// Audit
		&models.AuditLog{},
	); err != nil {
		log.Fatal("Failed to migrate database:", err)
	}
	log.Println("Database migration completed")

	// Create Fiber app
	app := fiber.New(fiber.Config{
		AppName:      "Beauty Salon ERP API",
		ServerHeader: "Beauty-Salon-ERP",
		BodyLimit:    4 * 1024 * 1024, // 4MB
	})

	// Global middleware
	app.Use(recover.New())
	app.Use(logger.New())
	app.Use(cors.New(cors.Config{
		AllowOrigins:     cfg.CORSAllowedOrigins,
		AllowMethods:     "GET,POST,PUT,DELETE,PATCH",
		AllowHeaders:     "Origin,Content-Type,Accept,Authorization",
		ExposeHeaders:    "Content-Length",
		AllowCredentials: true,
	}))

	// Health check
	app.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"success": true,
			"message": "Beauty Salon ERP API is running",
		})
	})

	// Initialize services
	authService := services.NewAuthService(cfg)
	customerAuthService := services.NewCustomerAuthService(cfg)

	// Initialize handlers
	authHandler := handlers.NewAuthHandler(authService)
	customerAuthHandler := handlers.NewCustomerAuthHandler(customerAuthService)

	// Setup routes
	routes.SetupAdminRoutes(app, authHandler, cfg)
	routes.SetupCustomerRoutes(app, customerAuthHandler, cfg)

	// Start server
	addr := cfg.Host + ":" + cfg.Port
	log.Printf("Server starting on %s", addr)
	if err := app.Listen(addr); err != nil {
		log.Fatal("Failed to start server:", err)
	}
}
