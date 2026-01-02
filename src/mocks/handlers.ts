/**
 * MSW (Mock Service Worker) Handlers
 *
 * Mock API endpoints for Beauty Salon ERP development
 * Following ULTRAMODE type safety rules
 */

import { http, HttpResponse } from 'msw'
import { mockUsers, mockCategories, mockServices, mockConsumables, mockAppointments, mockSales, mockAuthResponse, mockProducts } from './data'

// ============================================
// BASE URL
// ============================================

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000'

// ============================================
// AUTH HANDLERS
// ============================================

export const authHandlers = [
  // Login
  http.post(`${API_BASE}/api/v1/auth/login`, async ({ request }) => {
    const body = await request.json()
    const { email, password } = body as { email: string; password: string }

    // Mock validation
    if (email === 'admin@salon.com' && password === 'admin123') {
      return HttpResponse.json({
        success: true,
        data: mockAuthResponse,
      })
    }

    return HttpResponse.json(
      {
        success: false,
        error: 'Invalid credentials',
      },
      { status: 401 }
    )
  }),

  // Register
  http.post(`${API_BASE}/api/v1/auth/register`, async ({ request }) => {
    const body = await request.json()

    // Mock registration
    const newUser = {
      ...mockUsers[0],
      id: mockUsers.length + 1,
      email: (body as { email: string }).email,
    }

    return HttpResponse.json({
      success: true,
      data: {
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mock.token',
        user: newUser,
      },
    })
  }),

  // Get Current User
  http.get(`${API_BASE}/api/v1/auth/me`, () => {
    return HttpResponse.json({
      success: true,
      data: mockUsers[0],
    })
  }),
]

// ============================================
// CATEGORY HANDLERS
// ============================================

export const categoryHandlers = [
  // Get all categories
  http.get(`${API_BASE}/api/v1/categories`, () => {
    return HttpResponse.json({
      success: true,
      data: mockCategories,
    })
  }),

  // Get category tree
  http.get(`${API_BASE}/api/v1/categories/tree`, () => {
    return HttpResponse.json({
      success: true,
      data: mockCategories,
    })
  }),

  // Get single category
  http.get(`${API_BASE}/api/v1/categories/:id`, ({ params }) => {
    const id = Number(params.id)
    const category = mockCategories.find((c) => c.id === id)

    if (!category) {
      return HttpResponse.json(
        {
          success: false,
          error: 'Category not found',
        },
        { status: 404 }
      )
    }

    return HttpResponse.json({
      success: true,
      data: category,
    })
  }),
]

// ============================================
// SERVICE HANDLERS
// ============================================

export const serviceHandlers = [
  // Get all services
  http.get(`${API_BASE}/api/v1/services`, () => {
    return HttpResponse.json({
      success: true,
      data: mockServices,
    })
  }),

  // Get single service
  http.get(`${API_BASE}/api/v1/services/:id`, ({ params }) => {
    const id = Number(params.id)
    const service = mockServices.find((s) => s.id === id)

    if (!service) {
      return HttpResponse.json(
        {
          success: false,
          error: 'Service not found',
        },
        { status: 404 }
      )
    }

    return HttpResponse.json({
      success: true,
      data: service,
    })
  }),
]

// ============================================
// CONSUMABLE HANDLERS
// ============================================

export const consumableHandlers = [
  // Get all consumables
  http.get(`${API_BASE}/api/v1/consumables`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        items: mockConsumables,
        total: mockConsumables.length,
        page: 1,
        limit: 20,
      },
    })
  }),

  // Get low stock items
  http.get(`${API_BASE}/api/v1/inventory/low-stock`, () => {
    const lowStock = mockConsumables.filter((c) => c.current_stock < c.min_stock)

    return HttpResponse.json({
      success: true,
      data: lowStock,
    })
  }),

  // Get single consumable
  http.get(`${API_BASE}/api/v1/consumables/:id`, ({ params }) => {
    const id = Number(params.id)
    const consumable = mockConsumables.find((c) => c.id === id)

    if (!consumable) {
      return HttpResponse.json(
        {
          success: false,
          error: 'Consumable not found',
        },
        { status: 404 }
      )
    }

    return HttpResponse.json({
      success: true,
      data: consumable,
    })
  }),
]

// ============================================
// APPOINTMENT HANDLERS
// ============================================

export const appointmentHandlers = [
  // Get all appointments
  http.get(`${API_BASE}/api/v1/appointments`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        items: mockAppointments,
        total: mockAppointments.length,
        page: 1,
        limit: 20,
      },
    })
  }),

  // Get today's appointments
  http.get(`${API_BASE}/api/v1/dashboard/appointments/today`, () => {
    const today = new Date().toISOString().split('T')[0]
    const todayAppointments = mockAppointments.filter((a) =>
      a.start_time.startsWith(today)
    )

    return HttpResponse.json({
      success: true,
      data: todayAppointments,
    })
  }),

  // Get tomorrow's appointments
  http.get(`${API_BASE}/api/v1/dashboard/appointments/tomorrow`, () => {
    const tomorrow = new Date(Date.now() + 86400000).toISOString().split('T')[0]
    const tomorrowAppointments = mockAppointments.filter((a) =>
      a.start_time.startsWith(tomorrow)
    )

    return HttpResponse.json({
      success: true,
      data: tomorrowAppointments,
    })
  }),

  // Create appointment
  http.post(`${API_BASE}/api/v1/appointments`, async ({ request }) => {
    const body = await request.json()

    const newAppointment = {
      id: mockAppointments.length + 1,
      uuid: `550e8400-e29b-41d4-a716-446655440${mockAppointments.length + 100}`,
      ...body,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    return HttpResponse.json(
      {
        success: true,
        data: newAppointment,
      },
      { status: 201 }
    )
  }),
]

// ============================================
// PRODUCT HANDLERS
// ============================================

export const productHandlers = [
  // Get all products with pagination
  http.get(`${API_BASE}/api/v1/products`, ({ request }) => {
    const url = new URL(request.url)
    const page = Number(url.searchParams.get('page')) || 1
    const limit = Number(url.searchParams.get('limit')) || 20
    const search = url.searchParams.get('search') || ''
    const productType = url.searchParams.get('product_type') || ''
    const categoryId = url.searchParams.get('category_id')

    let filteredProducts = [...mockProducts]

    // Filter by search
    if (search) {
      filteredProducts = filteredProducts.filter((p) =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.productSku.toLowerCase().includes(search.toLowerCase())
      )
    }

    // Filter by product type
    if (productType) {
      filteredProducts = filteredProducts.filter((p) => p.productType === productType)
    }

    // Filter by category
    if (categoryId) {
      filteredProducts = filteredProducts.filter((p) => p.categoryId === Number(categoryId))
    }

    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex)

    return HttpResponse.json({
      success: true,
      data: {
        items: paginatedProducts,
        total: filteredProducts.length,
        page,
        limit,
      },
    })
  }),

  // Get single product
  http.get(`${API_BASE}/api/v1/products/:id`, ({ params }) => {
    const id = Number(params.id)
    const product = mockProducts.find((p) => p.id === id)

    if (!product) {
      return HttpResponse.json(
        {
          success: false,
          error: 'Product not found',
        },
        { status: 404 }
      )
    }

    return HttpResponse.json({
      success: true,
      data: product,
    })
  }),

  // Get product by SKU
  http.get(`${API_BASE}/api/v1/products/sku/:sku`, ({ params }) => {
    const { sku } = params
    const product = mockProducts.find((p) => p.productSku === sku)

    if (!product) {
      return HttpResponse.json(
        {
          success: false,
          error: 'Product not found',
        },
        { status: 404 }
      )
    }

    return HttpResponse.json({
      success: true,
      data: product,
    })
  }),

  // Get low stock products
  http.get(`${API_BASE}/api/v1/products/low-stock`, () => {
    const lowStockProducts = mockProducts.filter((p) => p.stockQuantity < p.minStockLevel)

    return HttpResponse.json({
      success: true,
      data: lowStockProducts,
    })
  }),

  // Create product
  http.post(`${API_BASE}/api/v1/products`, async ({ request }) => {
    const body = await request.json()

    const newProduct = {
      id: mockProducts.length + 1,
      productSku: body.productSku || `PRD${String(mockProducts.length + 1).padStart(6, '0')}`,
      ...body,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    return HttpResponse.json(
      {
        success: true,
        data: newProduct,
      },
      { status: 201 }
    )
  }),

  // Update product
  http.put(`${API_BASE}/api/v1/products/:id`, async ({ params, request }) => {
    const id = Number(params.id)
    const body = await request.json()

    const existingProduct = mockProducts.find((p) => p.id === id)
    if (!existingProduct) {
      return HttpResponse.json(
        {
          success: false,
          error: 'Product not found',
        },
        { status: 404 }
      )
    }

    const updatedProduct = {
      ...existingProduct,
      ...body,
      id,
      updatedAt: new Date().toISOString(),
    }

    return HttpResponse.json({
      success: true,
      data: updatedProduct,
    })
  }),

  // Delete product (soft delete)
  http.delete(`${API_BASE}/api/v1/products/:id`, ({ params }) => {
    const id = Number(params.id)
    const product = mockProducts.find((p) => p.id === id)

    if (!product) {
      return HttpResponse.json(
        {
          success: false,
          error: 'Product not found',
        },
        { status: 404 }
      )
    }

    return HttpResponse.json({
      success: true,
      message: 'Product deleted successfully',
    })
  }),

  // Update stock
  http.post(`${API_BASE}/api/v1/products/:id/stock`, async ({ params, request }) => {
    const id = Number(params.id)
    const body = await request.json()
    const { quantity, adjustment_type } = body as { quantity: number; adjustment_type: 'set' | 'add' | 'subtract' }

    const product = mockProducts.find((p) => p.id === id)
    if (!product) {
      return HttpResponse.json(
        {
          success: false,
          error: 'Product not found',
        },
        { status: 404 }
      )
    }

    let newStock = product.stockQuantity
    if (adjustment_type === 'set') {
      newStock = quantity
    } else if (adjustment_type === 'add') {
      newStock += quantity
    } else if (adjustment_type === 'subtract') {
      newStock -= quantity
    }

    const updatedProduct = {
      ...product,
      stockQuantity: Math.max(0, newStock),
      updatedAt: new Date().toISOString(),
    }

    return HttpResponse.json({
      success: true,
      data: updatedProduct,
    })
  }),
]

// ============================================
// SALES HANDLERS
// ============================================

export const saleHandlers = [
  // Get all sales
  http.get(`${API_BASE}/api/v1/sales`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        items: mockSales,
        total: mockSales.length,
        page: 1,
        limit: 20,
      },
    })
  }),

  // Get recent transactions
  http.get(`${API_BASE}/api/v1/dashboard/transactions`, () => {
    return HttpResponse.json({
      success: true,
      data: mockSales.slice(0, 5),
    })
  }),

  // Get single sale
  http.get(`${API_BASE}/api/v1/sales/:id`, ({ params }) => {
    const id = Number(params.id)
    const sale = mockSales.find((s) => s.id === id)

    if (!sale) {
      return HttpResponse.json(
        {
          success: false,
          error: 'Sale not found',
        },
        { status: 404 }
      )
    }

    return HttpResponse.json({
      success: true,
      data: sale,
    })
  }),

  // Cancel sale
  http.post(`${API_BASE}/api/v1/sales/:id/cancel`, ({ params }) => {
    const id = Number(params.id)
    const sale = mockSales.find((s) => s.id === id)

    if (!sale) {
      return HttpResponse.json(
        {
          success: false,
          error: 'Sale not found',
        },
        { status: 404 }
      )
    }

    // Update status to cancelled (-1)
    const cancelledSale = {
      ...sale,
      status: -1 as const,
      cancelled_at: new Date().toISOString(),
    }

    return HttpResponse.json({
      success: true,
      data: cancelledSale,
    })
  }),
]

// ============================================
// DASHBOARD HANDLERS
// ============================================

export const dashboardHandlers = [
  // Get dashboard stats
  http.get(`${API_BASE}/api/v1/dashboard/stats`, () => {
    return HttpResponse.json({
      success: true,
      data: {
        todayRevenue: 1250.5,
        monthRevenue: 15750.0,
        pendingAppointments: 5,
        lowStockCount: 2,
      },
    })
  }),
]

// ============================================
// COMBINED HANDLERS
// ============================================

export const handlers = [
  ...authHandlers,
  ...categoryHandlers,
  ...serviceHandlers,
  ...consumableHandlers,
  ...productHandlers,
  ...appointmentHandlers,
  ...saleHandlers,
  ...dashboardHandlers,
]
