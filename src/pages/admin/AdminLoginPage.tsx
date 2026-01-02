/**
 * Admin Login Page
 *
 * Separate login for Admin/Staff
 * Uses User table (not Customer)
 */

import { useState, FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { useLoginMutation } from '../../features/auth'
import { setCredentials } from '../../features/auth/authSlice'
import { useAppDispatch } from '../../app/store'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const dispatch = useAppDispatch()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const [login, { isLoading }] = useLoginMutation()

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    try {
      const result = await login({ email, password }).unwrap()

      // Check if user is admin/staff (not client)
      const role = result.user.role
      if (role === 'client') {
        setError('Müşteriler için /login kullanın')
        return
      }

      // Store credentials in Redux + localStorage
      dispatch(setCredentials({ user: result.user, token: result.token }))

      // Navigate to admin dashboard
      navigate('/admin/dashboard')
    } catch (err) {
      setError(err as string)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-neutral-100 px-4">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-lg shadow-xl p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-neutral-900 rounded-full mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-neutral-900">Admin Login</h1>
            <p className="text-neutral-600 mt-2">BeautySalon ERP Admin Panel</p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-neutral-700 mb-1">
                E-Mail
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                placeholder="admin@beautysalon.de"
                autoComplete="email"
              />
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-neutral-700 mb-1">
                Passwort
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-neutral-300 rounded-md focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:border-transparent"
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-neutral-900 text-white py-2 px-4 rounded-md hover:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? 'Wird geladen...' : 'Anmelden'}
            </button>
          </form>

          {/* Customer Login Link */}
          <div className="mt-6 text-center">
            <p className="text-sm text-neutral-600">
              Sind Sie Kunde?{' '}
              <a href="/login" className="font-medium text-neutral-900 hover:text-neutral-700">
                Hier anmelden
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
