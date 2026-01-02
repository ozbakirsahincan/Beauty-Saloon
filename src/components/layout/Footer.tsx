/**
 * Footer - German Legal Compliance
 *
 * Includes: Impressum, Datenschutz (Mandatory for German law)
 * Opening Hours, Contact, Newsletter
 */

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export function Footer() {
  const openingHours = [
    { day: 'Montag', hours: '09:00 - 18:00' },
    { day: 'Dienstag', hours: '09:00 - 18:00' },
    { day: 'Mittwoch', hours: '09:00 - 18:00' },
    { day: 'Donnerstag', hours: '09:00 - 20:00' },
    { day: 'Freitag', hours: '09:00 - 20:00' },
    { day: 'Samstag', hours: '10:00 - 16:00' },
    { day: 'Sonntag', hours: 'Geschlossen' },
  ]

  const quickLinks = [
    { name: 'Über uns', path: '/ueber-uns' },
    { name: 'Leistungen', path: '/leistungen' },
    { name: 'Galerie', path: '/galerie' },
    { name: 'Kontakt', path: '/kontakt' },
  ]

  const legalLinks = [
    { name: 'Impressum', path: '/impressum' },
    { name: 'Datenschutz', path: '/datenschutz' },
    { name: 'AGB', path: '/agb' },
  ]

  return (
    <footer className="bg-neutral-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand & Newsletter */}
          <div className="space-y-6">
            <div>
              <h3 className="text-2xl font-light tracking-wide mb-2">
                <span className="font-serif">Beauty</span>
                <span className="font-light">Salon</span>
              </h3>
              <p className="text-neutral-400 text-sm">
                Dein Moment der Entspannung & Perfektion
              </p>
            </div>

            {/* Newsletter */}
            <div>
              <h4 className="text-sm font-medium mb-3">Beauty Club Newsletter</h4>
              <form className="flex flex-col sm:flex-row gap-2">
                <input
                  type="email"
                  placeholder="Ihre E-Mail"
                  className="flex-1 px-4 py-2 bg-neutral-800 border border-neutral-700 rounded-lg text-sm focus:outline-none focus:border-neutral-500"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-white text-neutral-900 rounded-lg text-sm font-medium hover:bg-neutral-100 transition-colors"
                >
                  Anmelden
                </button>
              </form>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-medium mb-4">Schnelllinks</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-neutral-400 hover:text-white transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="text-sm font-medium mb-4">Öffnungszeiten</h4>
            <ul className="space-y-2">
              {openingHours.map((schedule) => (
                <li key={schedule.day} className="flex justify-between text-sm">
                  <span className="text-neutral-400">{schedule.day}</span>
                  <span className="text-white">{schedule.hours}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-medium mb-4">Kontakt</h4>
            <address className="not-italic space-y-3 text-sm">
              <div className="flex items-start space-x-3">
                <svg
                  className="w-5 h-5 text-neutral-400 mt-0.5 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                <div>
                  <p className="text-white">Musterstraße 123</p>
                  <p className="text-neutral-400">10115 Berlin</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <svg
                  className="w-5 h-5 text-neutral-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
                <a
                  href="tel:+4930123456789"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  +49 30 123 456 789
                </a>
              </div>

              <div className="flex items-center space-x-3">
                <svg
                  className="w-5 h-5 text-neutral-400 flex-shrink-0"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href="mailto:info@beautysalon.de"
                  className="text-neutral-400 hover:text-white transition-colors"
                >
                  info@beautysalon.de
                </a>
              </div>
            </address>
          </div>
        </div>

        {/* Bottom Bar - Legal */}
        <div className="mt-12 pt-8 border-t border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-neutral-400 text-sm">
              © {new Date().getFullYear()} BeautySalon. Alle Rechte vorbehalten.
            </p>

            <nav className="flex flex-wrap justify-center gap-6">
              {legalLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="text-neutral-400 hover:text-white transition-colors text-sm"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </footer>
  )
}
