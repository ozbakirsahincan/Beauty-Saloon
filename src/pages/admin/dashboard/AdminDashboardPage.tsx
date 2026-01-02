/**
 * Admin Dashboard Page
 *
 * Main dashboard for Admin/Staff
 * Shows key metrics: sales, appointments, low stock, etc.
 */

import { motion } from 'framer-motion'

export function AdminDashboardPage() {
  const stats = [
    {
      name: 'Heutige Termine',
      value: '12',
      change: '+2 von gestern',
      trend: 'up',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
      ),
    },
    {
      name: 'Heutige Umsatz',
      value: '1.245 €',
      change: '+18% vs. gestern',
      trend: 'up',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      name: 'Niedriger Lagerbestand',
      value: '5',
      change: 'Nachbestellung empfohlen',
      trend: 'warning',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
        </svg>
      ),
    },
    {
      name: 'Aktive Kunden',
      value: '248',
      change: '+12 diesen Monat',
      trend: 'up',
      icon: (
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
    },
  ]

  const todayAppointments = [
    { id: 1, time: '09:00', customer: 'Maria Schmidt', service: 'Gesichtsbehandlung', staff: 'Anna', status: 'confirmed' },
    { id: 2, time: '10:30', customer: 'Sarah Müller', service: 'Maniküre', staff: 'Lisa', status: 'confirmed' },
    { id: 3, time: '12:00', customer: 'Julia Wagner', service: 'Massage', staff: 'Anna', status: 'pending' },
    { id: 4, time: '14:00', customer: 'Laura Braun', service: 'Pediküre', staff: 'Lisa', status: 'confirmed' },
    { id: 5, time: '15:30', customer: 'Emma Becker', service: 'Gesichtsbehandlung', staff: 'Anna', status: 'confirmed' },
  ]

  const lowStockItems = [
    { id: 1, sku: 'CON000015', name: 'Nagellack Entferner', stock: 2, minStock: 10 },
    { id: 2, sku: 'CON000023', name: 'Gesichtscreme', stock: 5, minStock: 15 },
    { id: 3, sku: 'CON000031', name: 'Einweg Handtücher', stock: 8, minStock: 20 },
    { id: 4, sku: 'CON000042', name: 'Masken', stock: 3, minStock: 10 },
    { id: 5, sku: 'CON000051', name: 'Handschuhe', stock: 6, minStock: 25 },
  ]

  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold text-neutral-900">Dashboard</h1>
        <p className="text-neutral-600 mt-1">Willkommen zurück! Hier ist die Übersicht für heute.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <motion.div
            key={stat.name}
            className="bg-white rounded-xl shadow-sm p-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-neutral-600">{stat.name}</p>
                <p className="mt-2 text-3xl font-bold text-neutral-900">{stat.value}</p>
                <p className={`mt-2 text-sm ${
                  stat.trend === 'up' ? 'text-green-600' : stat.trend === 'warning' ? 'text-amber-600' : 'text-neutral-600'
                }`}>
                  {stat.change}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${
                stat.trend === 'up' ? 'bg-green-100 text-green-600' :
                stat.trend === 'warning' ? 'bg-amber-100 text-amber-600' :
                'bg-neutral-100 text-neutral-600'
              }`}>
                {stat.icon}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Two Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Today's Appointments */}
        <motion.div
          className="bg-white rounded-xl shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="p-6 border-b border-neutral-200">
            <h2 className="text-lg font-semibold text-neutral-900">Heutige Termine</h2>
            <p className="text-sm text-neutral-600 mt-1">{todayAppointments.length} Termine für heute</p>
          </div>
          <div className="divide-y divide-neutral-200">
            {todayAppointments.map((appointment) => (
              <div key={appointment.id} className="p-4 hover:bg-neutral-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-medium text-neutral-900">{appointment.time}</span>
                      <span className={`px-2 py-1 text-xs rounded-full ${
                        appointment.status === 'confirmed'
                          ? 'bg-green-100 text-green-700'
                          : 'bg-amber-100 text-amber-700'
                      }`}>
                        {appointment.status === 'confirmed' ? 'Bestätigt' : 'Ausstehend'}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-neutral-900 mt-1">{appointment.customer}</p>
                    <p className="text-sm text-neutral-600">{appointment.service}</p>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="text-sm text-neutral-600">mit {appointment.staff}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-neutral-200">
            <a href="/admin/services" className="block text-center text-sm font-medium text-neutral-900 hover:text-neutral-700">
              Alle Termine anzeigen →
            </a>
          </div>
        </motion.div>

        {/* Low Stock Items */}
        <motion.div
          className="bg-white rounded-xl shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <div className="p-6 border-b border-neutral-200">
            <h2 className="text-lg font-semibold text-neutral-900">Niedriger Lagerbestand</h2>
            <p className="text-sm text-neutral-600 mt-1">{lowStockItems.length} Artikel benötigen Nachbestellung</p>
          </div>
          <div className="divide-y divide-neutral-200">
            {lowStockItems.map((item) => (
              <div key={item.id} className="p-4 hover:bg-neutral-50 transition-colors">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-neutral-900">{item.name}</p>
                    <p className="text-xs text-neutral-600">{item.sku}</p>
                  </div>
                  <div className="ml-4 text-right">
                    <p className="text-sm font-semibold text-red-600">{item.stock} Stück</p>
                    <p className="text-xs text-neutral-600">Min: {item.minStock}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-neutral-200">
            <a href="/admin/produktbestand" className="block text-center text-sm font-medium text-neutral-900 hover:text-neutral-700">
              Alle Artikel anzeigen →
            </a>
          </div>
        </motion.div>
      </div>

      {/* Quick Actions */}
      <motion.div
        className="bg-white rounded-xl shadow-sm p-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <h2 className="text-lg font-semibold text-neutral-900 mb-4">Schnellaktionen</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <a
            href="/admin/kunden"
            className="flex flex-col items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
          >
            <svg className="w-8 h-8 text-neutral-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
            </svg>
            <span className="text-sm font-medium text-neutral-900">Neuer Kunde</span>
          </a>
          <a
            href="/admin/services"
            className="flex flex-col items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
          >
            <svg className="w-8 h-8 text-neutral-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span className="text-sm font-medium text-neutral-900">Neuer Termin</span>
          </a>
          <a
            href="/admin/rechnungen"
            className="flex flex-col items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
          >
            <svg className="w-8 h-8 text-neutral-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span className="text-sm font-medium text-neutral-900">Neue Rechnung</span>
          </a>
          <a
            href="/admin/kassenbereich"
            className="flex flex-col items-center p-4 bg-neutral-50 rounded-lg hover:bg-neutral-100 transition-colors"
          >
            <svg className="w-8 h-8 text-neutral-600 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
            <span className="text-sm font-medium text-neutral-900">Kasse öffnen</span>
          </a>
        </div>
      </motion.div>
    </div>
  )
}
