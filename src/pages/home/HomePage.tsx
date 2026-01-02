/**
 * Home Page - CYBERPUNK Beauty Salon
 *
 * - Neon colors (cyan, magenta, pink)
 * - Dark background with grid patterns
 * - Glitch effects
 * - Glowing elements
 * - Futuristic typography
 */

import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export function HomePage() {
  return (
    <div className="min-h-screen bg-black">
      {/* ========== HERO: Cyberpunk ========== */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Grid background */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/20 to-black" />

        {/* Glowing orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/20 rounded-full blur-[128px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-[128px]" />

        <div className="relative z-10 max-w-6xl mx-auto px-6 py-24 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
          >
            {/* Glitch badge */}
            <motion.div
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-8"
            >
              <span className="px-4 py-2 border border-cyan-400 text-cyan-400 text-xs font-bold tracking-[0.3em]">
                &lt; NEU: 2024 /&gt;
              </span>
            </motion.div>

            {/* Main headline with glow */}
            <h1 className="mb-8">
              <span className="block text-7xl md:text-9xl lg:text-[12rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-cyan-400 animate-gradient">
                SCHÖNHEIT
              </span>
              <span className="block text-5xl md:text-7xl lg:text-8xl font-light italic text-fuchsia-400">
                .protocol
              </span>
            </h1>

            {/* Typing effect subheadline */}
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8 font-mono">
              <span className="text-cyan-400">&gt;</span> Beauty-Behandlungen in Berlin
              <span className="animate-pulse">_</span>
            </p>

            {/* CTAs with neon glow */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <Link
                to="/login"
                className="group relative px-10 py-4 bg-transparent text-cyan-400 text-sm font-bold tracking-widest border border-cyan-400 hover:bg-cyan-400 hover:text-black transition-all"
                style={{ textShadow: '0 0 20px rgba(34,211,238,0.5)' }}
              >
                <span className="absolute inset-0 bg-cyan-400/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative">&lt; TERMIN /&gt;</span>
              </Link>
              <Link
                to="/leistungen"
                className="group relative px-10 py-4 bg-transparent text-fuchsia-400 text-sm font-bold tracking-widest border border-fuchsia-400 hover:bg-fuchsia-400 hover:text-black transition-all"
                style={{ textShadow: '0 0 20px rgba(232,121,249,0.5)' }}
              >
                <span className="absolute inset-0 bg-fuchsia-400/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity" />
                <span className="relative">&lt; LEISTUNGEN /&gt;</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 max-w-xl mx-auto">
              {[
                { label: 'YEARS', value: '10+' },
                { label: 'CLIENTS', value: '15K' },
                { label: 'RATING', value: '5★' },
              ].map((stat, index) => (
                <div key={index} className="border-t border-cyan-900/50 pt-4">
                  <p className="text-2xl font-bold text-cyan-400">{stat.value}</p>
                  <p className="text-xs text-gray-500 font-mono mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2 text-gray-600">
            <span className="text-xs font-mono">SCROLL</span>
            <div className="w-px h-8 bg-gradient-to-b from-cyan-400 to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* ========== SERVICES: Cyberpunk Cards ========== */}
      <section className="py-32 bg-black relative">
        {/* Scanline effect */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-900/5 to-transparent pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          {/* Section header */}
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-cyan-400 font-mono text-sm mb-4 block"
            >
              // SERVICES
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-6xl font-bold mb-4"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                MODULE
              </span>
            </motion.h2>
            <p className="text-gray-500 font-mono text-sm">
              Select your treatment protocol
            </p>
          </div>

          {/* Cyberpunk service cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                id: '01',
                title: 'GESICHTSPFLEGE',
                subtitle: 'ANTI_AGING',
                description: 'Reinigung, Feuchtigkeit, Lifting',
                price: '63€',
                color: 'cyan',
              },
              {
                id: '02',
                title: 'NAGELPFLEGE',
                subtitle: 'MANIKÜRE',
                description: 'Gel-Nägel, Shellac, Pflege',
                price: '25€',
                color: 'fuchsia',
              },
              {
                id: '03',
                title: 'KÖRPER',
                subtitle: 'WELLNESS',
                description: 'Massage, Peeling, Wrap',
                price: '40€',
                color: 'purple',
              },
            ].map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to="/leistungen" className="block">
                  <div className="group relative bg-black border border-gray-800 hover:border-cyan-900 transition-colors p-8">
                    {/* Corner accents */}
                    <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-cyan-400" />
                    <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-fuchsia-400" />
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-cyan-400" />
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-fuchsia-400" />

                    {/* Glowing ID */}
                    <div className="text-xs font-mono text-gray-600 mb-6">
                      {'<'} {service.id} {'/>'}
                    </div>

                    {/* Title with glow */}
                    <h3 className={`text-xl font-bold mb-2 text-${service.color}-400`}>
                      {service.title}
                    </h3>
                    <p className={`text-xs font-mono text-${service.color}-600 mb-6`}>
                      [{service.subtitle}]
                    </p>

                    <p className="text-gray-500 text-sm mb-6">{service.description}</p>

                    <div className="flex items-center justify-between pt-6 border-t border-gray-800">
                      <span className="text-2xl font-bold text-white">{service.price}</span>
                      <svg className={`w-5 h-5 text-${service.color}-400 group-hover:translate-x-1 transition-transform`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== ABOUT: Terminal Style ========== */}
      <section className="py-32 bg-gradient-to-b from-black to-purple-950/30 relative overflow-hidden">
        {/* Matrix rain effect background */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,136,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-8">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
                <span className="text-gray-600 font-mono text-sm ml-4">about.sh</span>
              </div>

              <div className="font-mono text-sm space-y-4">
                <p className="text-cyan-400">$ ./about --details</p>
                <p className="text-gray-400">
                  <span className="text-fuchsia-400">const</span> salon = {'{'}
                </p>
                <p className="text-gray-400 pl-4">
                  location: <span className="text-cyan-400">"Berlin-Charlottenburg"</span>,
                </p>
                <p className="text-gray-400 pl-4">
                  since: <span className="text-fuchsia-400">2014</span>,
                </p>
                <p className="text-gray-400 pl-4">
                  rating: <span className="text-cyan-400">"4.9/5.0"</span>,
                </p>
                <p className="text-gray-400 pl-4">
                  clients: <span className="text-fuchsia-400">15000</span>
                </p>
                <p className="text-gray-400">{'};'}</p>
                <p className="text-gray-500 mt-6">
                  // Exklusive Beauty-Behandlungen auf höchstem Niveau.
                  <br />
                  // Maßgeschneidert für Ihre individuellen Bedürfnisse.
                </p>
              </div>

              <Link
                to="/ueber-uns"
                className="inline-flex items-center gap-2 mt-8 text-cyan-400 hover:text-cyan-300 transition-colors font-mono text-sm group"
              >
                <span className="group-hover:translate-x-1 transition-transform">→</span>
                ./about --more
              </Link>
            </motion.div>

            {/* Features as system stats */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-mono text-sm"
            >
              <div className="border border-cyan-900/50 bg-black/50 p-6">
                <div className="flex items-center justify-between mb-4 pb-4 border-b border-cyan-900/30">
                  <span className="text-gray-500">system_status</span>
                  <span className="text-green-400">● ONLINE</span>
                </div>
                {[
                  { label: 'PRODUCTS', value: 'Premium', status: 'OK' },
                  { label: 'TEAM', value: 'Certified', status: 'OK' },
                  { label: 'HYGIENE', value: 'Level 10', status: 'OK' },
                  { label: 'QUALITY', value: '100%', status: 'OK' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-800 last:border-0">
                    <span className="text-cyan-400">{item.label}</span>
                    <span className="text-gray-400">{item.value}</span>
                    <span className="text-green-400 text-xs">[{item.status}]</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ========== TESTIMONIALS ========== */}
      <section className="py-32 bg-black relative">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-fuchsia-400 font-mono text-sm mb-4 block"
            >
              // REVIEWS
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-4xl md:text-5xl font-bold"
            >
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-cyan-400">
                USER_FEEDBACK
              </span>
            </motion.h2>
          </div>

          {/* Terminal-style review */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12 border border-gray-800 bg-black/50 p-8"
          >
            <div className="flex items-center gap-2 mb-4 pb-4 border-b border-gray-800">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-gray-600 font-mono text-sm">review_01.log</span>
            </div>
            <div className="flex gap-6">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-fuchsia-500 flex items-center justify-center text-black font-bold text-xl flex-shrink-0">
                MS
              </div>
              <div className="flex-1">
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-cyan-400">★</span>
                  ))}
                </div>
                <blockquote className="text-gray-300 mb-4 font-mono text-sm">
                  "Absolut exquisit! Das Team ist höchst professionell und die Ergebnisse sind jedes Mal verblüffend."
                </blockquote>
                <div className="text-xs text-gray-500 font-mono">
                  <span className="text-cyan-400">user:</span> Maria von Schwarzkopf
                  <br />
                  <span className="text-cyan-400">since:</span> 2018
                </div>
              </div>
            </div>
          </motion.div>

          {/* More reviews */}
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                text: 'Endlich ein Salon, der wirklich versteht, was premium Service bedeutet.',
                name: 'Anna-Lena Schmidt',
              },
              {
                text: 'Perfektion in jedem Detail. Von der Atmosphäre bis zur Behandlung.',
                name: 'Dr. Sandra Klein',
              },
            ].map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="border border-gray-800 bg-black/30 p-6 hover:border-fuchsia-900/50 transition-colors"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-xs text-fuchsia-400">★</span>
                  ))}
                </div>
                <p className="text-gray-400 text-sm mb-4">{review.text}</p>
                <p className="text-xs font-mono text-cyan-400">{review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== CTA: Glitch ========== */}
      <section className="py-32 bg-black relative overflow-hidden">
        {/* Glitch background */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 via-transparent to-fuchsia-900/20" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(232,121,249,0.05)_1px,transparent_1px)] bg-[size:100px_100px]" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            {/* Glitch text effect */}
            <motion.div
              animate={{ opacity: [1, 0.8, 1] }}
              transition={{ duration: 3, repeat: Infinity }}
            >
              <h2 className="text-5xl md:text-7xl font-bold mb-8">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-cyan-400">
                  READY TO
                </span>
                <br />
                <span className="italic text-fuchsia-400">BEGIN?</span>
              </h2>
            </motion.div>

            <p className="text-gray-500 font-mono mb-12">
              &gt; Initiate booking sequence_
            </p>

            <Link
              to="/login"
              className="inline-block px-12 py-4 bg-gradient-to-r from-cyan-500 to-fuchsia-500 text-black text-sm font-bold tracking-widest hover:scale-105 transition-transform"
              style={{ textShadow: '0 0 30px rgba(34,211,238,0.8)' }}
            >
              &lt; TERMIN BUCHEN /&gt;
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
