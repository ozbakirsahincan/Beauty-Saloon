/**
 * Produkte (Products) Page
 *
 * Admin page for managing products with full CRUD functionality
 * German UI with filtering, search, and pagination
 */

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  useGetProductsQuery,
  useDeleteProductMutation,
  useUpdateStockMutation,
  type Product,
  type ProductsQueryParams,
} from '../../../features/admin/products'
import type { ProductType } from '../../../types/entities/Product.types'

// ============================================
// Helper Components
// ============================================

function ProductTypeBadge({ type }: { type: ProductType }) {
  const typeConfig: Record<ProductType, { label: string; className: string }> = {
    physical: { label: 'Produkt', className: 'bg-blue-100 text-blue-700' },
    service: { label: 'Service', className: 'bg-purple-100 text-purple-700' },
    consumable: { label: 'Verbrauchsmaterial', className: 'bg-amber-100 text-amber-700' },
    digital: { label: 'Digital', className: 'bg-green-100 text-green-700' },
    bundle: { label: 'Paket', className: 'bg-pink-100 text-pink-700' },
  }

  const config = typeConfig[type]
  return (
    <span className={`px-2 py-1 text-xs font-medium rounded-full ${config.className}`}>
      {config.label}
    </span>
  )
}

function StockBadge({ stock, minStock }: { stock: number; minStock: number }) {
  if (stock <= 0) {
    return <span className="text-sm font-medium text-red-600">Nicht verfügbar</span>
  }
  if (stock < minStock) {
    return <span className="text-sm font-medium text-amber-600">Niedrig ({stock})</span>
  }
  return <span className="text-sm font-medium text-green-600">Verfügbar ({stock})</span>
}

function StockAdjustmentModal({
  product,
  onClose,
  onUpdate,
}: {
  product: Product
  onClose: () => void
  onUpdate: (data: { quantity: number; adjustment_type: 'set' | 'add' | 'subtract'; reason?: string }) => void
}) {
  const [quantity, setQuantity] = useState(0)
  const [adjustmentType, setAdjustmentType] = useState<'set' | 'add' | 'subtract'>('set')
  const [reason, setReason] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onUpdate({ quantity, adjustment_type: adjustmentType, reason })
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
      <motion.div
        className="bg-white rounded-lg shadow-xl max-w-md w-full p-6"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Lagerbestand anpassen</h3>
        <p className="text-sm text-neutral-600 mb-4">
          {product.name} - Aktueller Bestand: {product.stockQuantity}
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Anpassungstyp
            </label>
            <select
              value={adjustmentType}
              onChange={(e) => setAdjustmentType(e.target.value as 'set' | 'add' | 'subtract')}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md"
            >
              <option value="set">Auf Wert setzen</option>
              <option value="add">Hinzufügen</option>
              <option value="subtract">Abziehen</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Menge
            </label>
            <input
              type="number"
              min="0"
              value={quantity}
              onChange={(e) => setQuantity(Number(e.target.value))}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Grund (optional)
            </label>
            <input
              type="text"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md"
              placeholder="z.B. Nachbestellung, Inventur..."
            />
          </div>

          <div className="flex space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-neutral-300 rounded-md hover:bg-neutral-50"
            >
              Abbrechen
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 bg-neutral-900 text-white rounded-md hover:bg-neutral-800"
            >
              Aktualisieren
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  )
}

// ============================================
// Main Products Page
// ============================================

export function ProductsPage() {
  // Query params state
  const [params, setParams] = useState<ProductsQueryParams>({
    page: 1,
    limit: 20,
    search: '',
    product_type: '',
    category_id: undefined,
  })

  // Local state for filters
  const [searchInput, setSearchInput] = useState('')
  const [productTypeFilter, setProductTypeFilter] = useState<string>('')
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)
  const [showStockModal, setShowStockModal] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  // API hooks
  const { data: productsData, isLoading, error, refetch } = useGetProductsQuery(params)
  const [deleteProduct, { isLoading: isDeleting }] = useDeleteProductMutation()
  const [updateStock, { isLoading: isUpdatingStock }] = useUpdateStockMutation()

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      setParams((prev) => ({ ...prev, search: searchInput, page: 1 }))
    }, 500)
    return () => clearTimeout(timer)
  }, [searchInput])

  // Handlers
  const handleProductTypeChange = (type: string) => {
    setProductTypeFilter(type)
    setParams((prev) => ({ ...prev, product_type: type || undefined, page: 1 }))
  }

  const handleDelete = async () => {
    if (!selectedProduct) return
    try {
      await deleteProduct(selectedProduct.id).unwrap()
      setShowDeleteConfirm(false)
      setSelectedProduct(null)
    } catch (err) {
      console.error('Failed to delete product:', err)
    }
  }

  const handleStockUpdate = async (data: { quantity: number; adjustment_type: 'set' | 'add' | 'subtract'; reason?: string }) => {
    if (!selectedProduct) return
    try {
      await updateStock({ id: selectedProduct.id, data }).unwrap()
      setShowStockModal(false)
      setSelectedProduct(null)
    } catch (err) {
      console.error('Failed to update stock:', err)
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">Produkte</h1>
          <p className="text-neutral-600 mt-1">
            Verwalten Sie Ihre Produkte, Services und Verbrauchsmaterialien
          </p>
        </div>
        <button className="px-4 py-2 bg-neutral-900 text-white rounded-md hover:bg-neutral-800 flex items-center space-x-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>Neues Produkt</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Suche
            </label>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Name oder SKU..."
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900"
            />
          </div>

          {/* Product Type Filter */}
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Produkttyp
            </label>
            <select
              value={productTypeFilter}
              onChange={(e) => handleProductTypeChange(e.target.value)}
              className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900"
            >
              <option value="">Alle Typen</option>
              <option value="physical">Produkt</option>
              <option value="service">Service</option>
              <option value="consumable">Verbrauchsmaterial</option>
              <option value="digital">Digital</option>
              <option value="bundle">Paket</option>
            </select>
          </div>

          {/* Results Count */}
          <div className="flex items-end">
            <p className="text-sm text-neutral-600 pb-2">
              {productsData ? `${productsData.total} Produkte` : 'Wird geladen...'}
            </p>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <motion.div
        className="bg-white rounded-lg shadow-sm overflow-hidden"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {isLoading ? (
          <div className="p-8 text-center text-neutral-600">Wird geladen...</div>
        ) : error ? (
          <div className="p-8 text-center text-red-600">
            Fehler beim Laden der Produkte
          </div>
        ) : productsData && productsData.items.length > 0 ? (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-neutral-50 border-b border-neutral-200">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-700 uppercase tracking-wider">
                      Produkt
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-700 uppercase tracking-wider">
                      Typ
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-700 uppercase tracking-wider">
                      Preis
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-700 uppercase tracking-wider">
                      Lagerbestand
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-neutral-700 uppercase tracking-wider">
                      Marge
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-neutral-700 uppercase tracking-wider">
                      Aktionen
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-200">
                  {productsData.items.map((product) => (
                    <tr key={product.id} className="hover:bg-neutral-50">
                      <td className="px-6 py-4">
                        <div className="flex items-start space-x-3">
                          {product.images && product.images.length > 0 && (
                            <img
                              src={product.images[0]}
                              alt={product.name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                          )}
                          <div>
                            <p className="text-sm font-medium text-neutral-900">{product.name}</p>
                            <p className="text-xs text-neutral-600">{product.productSku}</p>
                            {product.barcode && (
                              <p className="text-xs text-neutral-500">EAN: {product.barcode}</p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <ProductTypeBadge type={product.productType} />
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-neutral-900">
                          {formatCurrency(product.priceGross)}
                        </p>
                        <p className="text-xs text-neutral-600">
                          {formatCurrency(product.priceNet)} net
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <StockBadge stock={product.stockQuantity} minStock={product.minStockLevel} />
                      </td>
                      <td className="px-6 py-4">
                        <p className="text-sm font-medium text-neutral-900">
                          {product.profitMargin?.toFixed(1)}%
                        </p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => {
                              setSelectedProduct(product)
                              setShowStockModal(true)
                            }}
                            className="p-2 text-amber-600 hover:bg-amber-50 rounded-md"
                            title="Lagerbestand anpassen"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                            </svg>
                          </button>
                          <button className="p-2 text-neutral-600 hover:bg-neutral-100 rounded-md" title="Bearbeiten">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => {
                              setSelectedProduct(product)
                              setShowDeleteConfirm(true)
                            }}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-md"
                            title="Löschen"
                          >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {productsData.total > productsData.limit && (
              <div className="px-6 py-4 border-t border-neutral-200 flex items-center justify-between">
                <p className="text-sm text-neutral-600">
                  Zeige {((params.page || 1) - 1) * (params.limit || 20) + 1} bis{' '}
                  {Math.min((params.page || 1) * (params.limit || 20), productsData.total)} von{' '}
                  {productsData.total} Produkte
                </p>
                <div className="flex space-x-2">
                  <button
                    onClick={() => setParams((prev) => ({ ...prev, page: Math.max(1, (prev.page || 1) - 1) }))}
                    disabled={(params.page || 1) === 1}
                    className="px-3 py-1 border border-neutral-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neutral-50"
                  >
                    Zurück
                  </button>
                  <button
                    onClick={() =>
                      setParams((prev) => ({
                        ...prev,
                        page: Math.min(Math.ceil(productsData.total / (params.limit || 20)), (prev.page || 1) + 1),
                      }))
                    }
                    disabled={(params.page || 1) * (params.limit || 20) >= productsData.total}
                    className="px-3 py-1 border border-neutral-300 rounded-md disabled:opacity-50 disabled:cursor-not-allowed hover:bg-neutral-50"
                  >
                    Weiter
                  </button>
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="p-8 text-center text-neutral-600">
            Keine Produkte gefunden
          </div>
        )}
      </motion.div>

      {/* Stock Adjustment Modal */}
      {showStockModal && selectedProduct && (
        <StockAdjustmentModal
          product={selectedProduct}
          onClose={() => {
            setShowStockModal(false)
            setSelectedProduct(null)
          }}
          onUpdate={handleStockUpdate}
        />
      )}

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 px-4">
          <motion.div
            className="bg-white rounded-lg shadow-xl max-w-md w-full p-6"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="flex items-start space-x-3">
              <div className="flex-shrink-0">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                </svg>
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-neutral-900">Produkt löschen?</h3>
                <p className="text-sm text-neutral-600 mt-2">
                  Möchten Sie "{selectedProduct.name}" wirklich löschen? Diese Aktion kann nicht rückgängig gemacht werden.
                </p>
              </div>
            </div>
            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => {
                  setShowDeleteConfirm(false)
                  setSelectedProduct(null)
                }}
                disabled={isDeleting}
                className="flex-1 px-4 py-2 border border-neutral-300 rounded-md hover:bg-neutral-50 disabled:opacity-50"
              >
                Abbrechen
              </button>
              <button
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:opacity-50"
              >
                {isDeleting ? 'Wird gelöscht...' : 'Löschen'}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
