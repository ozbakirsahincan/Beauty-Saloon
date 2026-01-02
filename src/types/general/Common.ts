/**
 * Common API Response Types
 *
 * These types follow the Backend DTO structure 1:1
 * Backend Go response → Frontend TypeScript type
 */

// Generic API Success Response (Backend: SuccessResponse[T])
export interface ApiResponse<T> {
  success: true
  data: T
  message?: string
}

// Generic API Error Response (Backend: ErrorResponse)
export interface ApiErrorResponse {
  success: false
  error: string
  code?: string
  details?: Record<string, unknown>
}

// Union type for all API responses
export type ApiResult<T> = ApiResponse<T> | ApiErrorResponse

// Paginated List Response (Backend: ListResponse[T])
export interface ApiListResponse<T> {
  items: T[]
  total: number
  page: number
  limit: number
}

// Pagination Request Params
export interface PaginationParams {
  page?: number
  limit?: number
  sort?: string
  order?: 'asc' | 'desc'
}

// Generic Filter Params
export interface FilterParams {
  search?: string
  status?: string
  category_id?: number
  date_from?: string
  date_to?: string
}
