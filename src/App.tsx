import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/layout/Layout'
import { AdminLayout } from './components/admin/AdminLayout'
import { HomePage } from './pages/home/HomePage'
import { LoginPage } from './pages/auth/LoginPage'
import { RegisterPage } from './pages/auth/RegisterPage'
import { AdminLoginPage } from './pages/admin/AdminLoginPage'
import { AdminDashboardPage } from './pages/admin/dashboard/AdminDashboardPage'
import { ProductsPage } from './pages/admin/produkte'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ==================== PUBLIC ROUTES ==================== */}
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="leistungen" element={<div>Leistungen (Services)</div>} />
          <Route path="ueber-uns" element={<div>Über Uns (About)</div>} />
          <Route path="galerie" element={<div>Galerie (Gallery)</div>} />
          <Route path="kontakt" element={<div>Kontakt (Contact)</div>} />
          <Route path="impressum" element={<div>Impressum</div>} />
          <Route path="datenschutz" element={<div>Datenschutz</div>} />
          <Route path="agb" element={<div>AGB</div>} />
        </Route>

        {/* ==================== CUSTOMER ROUTES ==================== */}
        {/* Customer Login (separate from admin) */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Customer Portal - /client/* */}
        <Route path="/client" element={<div>ClientLayout</div>}>
          <Route index element={<Navigate to="/client/dashboard" replace />} />
          <Route path="dashboard" element={<div>Customer Dashboard</div>} />
          <Route path="services" element={<div>Received Services (Randevu Geçmişi)</div>} />
          <Route path="addresses" element={<div>Address Management</div>} />
          <Route path="cart" element={<div>Shopping Cart</div>} />
        </Route>

        {/* ==================== ADMIN/STAFF ROUTES ==================== */}
        {/* Admin Login - /admin/login */}
        <Route path="/admin/login" element={<AdminLoginPage />} />

        {/* Admin Dashboard - /admin/* */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<AdminDashboardPage />} />
          <Route path="produkte" element={<ProductsPage />} />
          <Route path="kategorien" element={<div>Kategorien (Categories)</div>} />
          <Route path="services" element={<div>Services (Hizmetler)</div>} />
          <Route path="kunden" element={<div>Kunden (Customers)</div>} />
          <Route path="produktbestand" element={<div>Produktbestand (Inventory)</div>} />
          <Route path="rechnungen" element={<div>Rechnungen (Invoices)</div>} />
          <Route path="kassenbereich" element={<div>Kassenbereich (Cash Register)</div>} />
          <Route path="benutzer" element={<div>Benutzer (Users)</div>} />
          <Route path="rollen" element={<div>Rollen (Roles)</div>} />
          <Route path="einstellungen" element={<div>Einstellungen (Settings)</div>} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
