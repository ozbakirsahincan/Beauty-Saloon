/**
 * Products API - RTK Query
 *
 * Provides product management endpoints:
 * - getProducts: GET /api/v1/products (with pagination, filters)
 * - getProduct: GET /api/v1/products/:id
 * - getProductBySKU: GET /api/v1/products/sku/:sku
 * - getLowStockProducts: GET /api/v1/products/low-stock
 * - createProduct: POST /api/v1/products
 * - updateProduct: PUT /api/v1/products/:id
 * - deleteProduct: DELETE /api/v1/products/:id
 * - updateStock: POST /api/v1/products/:id/stock
 */

import { apiSlice } from '../../../app/api/apiSlice'
import type { Product } from '../../../types/entities/Product.types'

// ============================================
// Types
// ============================================

export interface ProductsQueryParams {
  page?: number
  limit?: number
  search?: string
  product_type?: string
  category_id?: number
}

export interface PaginatedProductsResponse {
  items: Product[]
  total: number
  page: number
  limit: number
}

export interface CreateProductRequest {
  productSku: string
  barcode?: string
  name: string
  nameDe?: string
  nameTr?: string
  productType: string
  categoryId?: number
  priceNet: number
  priceGross: number
  priceWeekend?: number
  comparePriceNet?: number
  purchasePrice: number
  costPrice?: number
  profitMargin?: number
  taxRate: number
  stockQuantity: number
  minStockLevel: number
  allowBackorder?: boolean
  durationMinutes?: number
  onlineBookable?: boolean
  hasVariants?: boolean
  variantOptions?: string[]
  images?: string[]
  description?: string
  descriptionDe?: string
  descriptionTr?: string
  isActive?: boolean
  isFeatured?: boolean
  isTaxExempt?: boolean
  requiresDeposit?: boolean
  depositAmount?: number
}

export interface UpdateProductRequest extends Partial<CreateProductRequest> {}

export interface UpdateStockRequest {
  quantity: number
  adjustment_type: 'set' | 'add' | 'subtract'
  reason?: string
}

// ============================================
// Products API
// ============================================

export const productsApi = apiSlice.injectEndpoints({
  endpoints: (build) => ({
    /**
     * Get all products with pagination and filters
     * GET /api/v1/products
     */
    getProducts: build.query<PaginatedProductsResponse, ProductsQueryParams>({
      query: (params) => ({
        url: '/api/v1/products',
        params: {
          page: params.page || 1,
          limit: params.limit || 20,
          search: params.search,
          product_type: params.product_type,
          category_id: params.category_id,
        },
      }),
      providesTags: (result) =>
        result
          ? [...result.items.map(({ id }) => ({ type: 'Product' as const, id })), { type: 'Product', id: 'LIST' }]
          : [{ type: 'Product', id: 'LIST' }],
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Failed to fetch products'
      },
    }),

    /**
     * Get single product by ID
     * GET /api/v1/products/:id
     */
    getProduct: build.query<Product, number>({
      query: (id) => `/api/v1/products/${id}`,
      providesTags: (result, error, id) => [{ type: 'Product', id }],
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Failed to fetch product'
      },
    }),

    /**
     * Get product by SKU
     * GET /api/v1/products/sku/:sku
     */
    getProductBySKU: build.query<Product, string>({
      query: (sku) => `/api/v1/products/sku/${sku}`,
      providesTags: (result, error, sku) => [{ type: 'Product', id: `SKU-${sku}` }],
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Failed to fetch product by SKU'
      },
    }),

    /**
     * Get low stock products
     * GET /api/v1/products/low-stock
     */
    getLowStockProducts: build.query<Product[], void>({
      query: () => '/api/v1/products/low-stock',
      providesTags: (result) =>
        result
          ? [...result.map(({ id }) => ({ type: 'Product' as const, id })), { type: 'Product', id: 'LOW-STOCK' }]
          : [{ type: 'Product', id: 'LOW-STOCK' }],
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Failed to fetch low stock products'
      },
    }),

    /**
     * Create new product
     * POST /api/v1/products
     */
    createProduct: build.mutation<Product, CreateProductRequest>({
      query: (data) => ({
        url: '/api/v1/products',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: [{ type: 'Product', id: 'LIST' }, { type: 'Product', id: 'LOW-STOCK' }],
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Failed to create product'
      },
    }),

    /**
     * Update existing product
     * PUT /api/v1/products/:id
     */
    updateProduct: build.mutation<Product, { id: number; data: UpdateProductRequest }>({
      query: ({ id, data }) => ({
        url: `/api/v1/products/${id}`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Product', id },
        { type: 'Product', id: 'LIST' },
        { type: 'Product', id: 'LOW-STOCK' },
      ],
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Failed to update product'
      },
    }),

    /**
     * Delete product (soft delete)
     * DELETE /api/v1/products/:id
     */
    deleteProduct: build.mutation<void, number>({
      query: (id) => ({
        url: `/api/v1/products/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Product', id },
        { type: 'Product', id: 'LIST' },
      ],
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Failed to delete product'
      },
    }),

    /**
     * Update product stock
     * POST /api/v1/products/:id/stock
     */
    updateStock: build.mutation<Product, { id: number; data: UpdateStockRequest }>({
      query: ({ id, data }) => ({
        url: `/api/v1/products/${id}/stock`,
        method: 'POST',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [
        { type: 'Product', id },
        { type: 'Product', id: 'LIST' },
        { type: 'Product', id: 'LOW-STOCK' },
      ],
      transformErrorResponse: (response: { status: number; data: { success: boolean; error: string } }) => {
        return response.data?.error || 'Failed to update stock'
      },
    }),
  }),
})

// Export hooks for usage in components
export const {
  useGetProductsQuery,
  useGetProductQuery,
  useGetProductBySKUQuery,
  useGetLowStockProductsQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
  useUpdateStockMutation,
} = productsApi
