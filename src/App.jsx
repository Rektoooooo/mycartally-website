import { useEffect, useRef, useState } from 'react'
import { motion, useInView, useScroll, useTransform, AnimatePresence } from 'motion/react'

// Icons
const Icons = {
  Car: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193l-2.254-3.381A2.25 2.25 0 0014.25 3.75H9.75a2.25 2.25 0 00-1.875 1.001L5.621 8.183a17.902 17.902 0 00-3.213 9.193c-.039.62.469 1.124 1.09 1.124H4.5" />
    </svg>
  ),
  Receipt: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
    </svg>
  ),
  Fuel: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
    </svg>
  ),
  Chart: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
    </svg>
  ),
  Bell: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0" />
    </svg>
  ),
  Camera: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z" />
    </svg>
  ),
  Shield: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
    </svg>
  ),
  Apple: () => (
    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  ),
  ArrowRight: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
    </svg>
  ),
  Check: () => (
    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
    </svg>
  ),
  Sparkle: () => (
    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2L13.09 8.26L20 9L13.09 9.74L12 16L10.91 9.74L4 9L10.91 8.26L12 2Z" />
    </svg>
  ),
  Menu: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
  ),
  Close: () => (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  ),
}

// Animated counter
function AnimatedCounter({ target, suffix = '', prefix = '', duration = 2 }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return
    let start = 0
    const increment = target / (duration * 60)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 1000 / 60)
    return () => clearInterval(timer)
  }, [isInView, target, duration])

  return <span ref={ref}>{prefix}{count}{suffix}</span>
}

// Product mockup with app interface
function ProductMockup() {
  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 60, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Ambient glow */}
      <div className="absolute -inset-20 bg-gradient-to-r from-accent-400/20 via-transparent to-warm-400/10 blur-3xl opacity-50" />

      {/* Main product window */}
      <div className="relative glass-card overflow-hidden" style={{ width: '520px' }}>
        {/* Window controls */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-white/5">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-500/80" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
            <div className="w-3 h-3 rounded-full bg-green-500/80" />
          </div>
          <div className="flex-1 text-center">
            <span className="text-xs text-chalk-400 font-medium">MyCarTally</span>
          </div>
        </div>

        {/* App interface */}
        <div className="p-5 bg-void-950">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="text-chalk-400 text-sm">Dashboard</p>
              <h3 className="text-chalk-100 font-display text-xl">My Vehicles</h3>
            </div>
            <motion.div
              className="w-10 h-10 rounded-xl bg-accent-400/10 border border-accent-400/30 flex items-center justify-center cursor-pointer"
              whileHover={{ scale: 1.1, borderColor: 'rgba(212, 255, 0, 0.5)' }}
            >
              <span className="text-accent-400 text-xl">+</span>
            </motion.div>
          </div>

          {/* Car card */}
          <motion.div
            className="bg-void-800/50 rounded-2xl p-4 border border-white/5 mb-4"
            animate={{ y: [0, -4, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-accent-400/20 to-accent-400/5 border border-accent-400/20 flex items-center justify-center">
                <Icons.Car />
              </div>
              <div className="flex-1">
                <h4 className="text-chalk-100 font-semibold">BMW 320d</h4>
                <p className="text-chalk-400 text-sm">45,230 km driven</p>
              </div>
              <div className="text-right">
                <p className="text-accent-400 font-display text-lg">6.2</p>
                <p className="text-chalk-500 text-xs">L/100km</p>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { label: 'Last Fill', value: '42.5L', color: 'accent' },
                { label: 'This Month', value: '2,450 CZK', color: 'warm' },
                { label: 'Service', value: '500 km', color: 'chalk' },
              ].map((stat) => (
                <div key={stat.label} className="bg-void-900/80 rounded-xl p-3 text-center">
                  <p className={`font-semibold text-sm ${stat.color === 'accent' ? 'text-accent-400' : stat.color === 'warm' ? 'text-warm-400' : 'text-chalk-200'}`}>
                    {stat.value}
                  </p>
                  <p className="text-chalk-500 text-xs mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Recent activity */}
          <div className="space-y-2">
            <p className="text-chalk-400 text-xs uppercase tracking-wider mb-3">Recent Activity</p>
            {[
              { icon: Icons.Fuel, title: 'Fuel', desc: 'Shell Station', amount: '-850 CZK', time: '2h ago' },
              { icon: Icons.Receipt, title: 'Service', desc: 'Oil Change', amount: '-2,100 CZK', time: 'Yesterday' },
            ].map((item, i) => (
              <motion.div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl bg-void-800/30 border border-white/5"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="w-10 h-10 rounded-lg bg-void-700 flex items-center justify-center text-chalk-300">
                  <item.icon />
                </div>
                <div className="flex-1">
                  <p className="text-chalk-100 text-sm font-medium">{item.title}</p>
                  <p className="text-chalk-500 text-xs">{item.desc}</p>
                </div>
                <div className="text-right">
                  <p className="text-chalk-200 text-sm font-medium">{item.amount}</p>
                  <p className="text-chalk-500 text-xs">{item.time}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating notification */}
      <motion.div
        className="absolute -right-8 top-24 glass-card p-3 shadow-2xl shadow-black/50"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
        transition={{
          opacity: { delay: 1, duration: 0.5 },
          x: { delay: 1, duration: 0.5 },
          y: { delay: 1.5, duration: 4, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-accent-400/20 flex items-center justify-center">
            <Icons.Check />
          </div>
          <div>
            <p className="text-chalk-100 text-sm font-medium">Receipt Scanned</p>
            <p className="text-accent-400 text-xs font-medium">850 CZK added</p>
          </div>
        </div>
      </motion.div>

      {/* Floating reminder */}
      <motion.div
        className="absolute -left-12 bottom-20 glass-card p-3 shadow-2xl shadow-black/50"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.2, duration: 0.5 },
          x: { delay: 1.2, duration: 0.5 },
          y: { delay: 1.7, duration: 5, repeat: Infinity, ease: "easeInOut" }
        }}
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-warm-400/20 flex items-center justify-center text-warm-400">
            <Icons.Bell />
          </div>
          <div>
            <p className="text-chalk-100 text-sm font-medium">Service Due</p>
            <p className="text-chalk-400 text-xs">Oil change in 500 km</p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

// Feature card
function FeatureCard({ icon: Icon, title, description, index }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-50px" })

  return (
    <motion.div
      ref={ref}
      className="glass-card p-6 group"
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="feature-icon mb-5 group-hover:scale-110 group-hover:rotate-[-5deg] transition-all duration-300">
        <Icon />
      </div>
      <h3 className="text-chalk-100 font-display text-lg mb-2">{title}</h3>
      <p className="text-chalk-400 text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
}

// Partner logo placeholder
function PartnerLogo({ name }) {
  return (
    <div className="flex items-center gap-2 text-chalk-500 opacity-60 hover:opacity-100 transition-opacity">
      <div className="w-8 h-8 rounded-lg bg-void-700 flex items-center justify-center text-xs font-bold">
        {name[0]}
      </div>
      <span className="font-display text-sm">{name}</span>
    </div>
  )
}

// Main App
function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const navBg = useTransform(scrollYProgress, [0, 0.05], ['rgba(5,5,5,0)', 'rgba(5,5,5,0.9)'])

  const features = [
    {
      icon: Icons.Camera,
      title: "AI Receipt Scanner",
      description: "Point your camera at any receipt. Our AI instantly extracts fuel prices, liters, and totals."
    },
    {
      icon: Icons.Fuel,
      title: "Smart Fuel Logging",
      description: "Track every fill-up with automatic consumption calculations and price trends."
    },
    {
      icon: Icons.Chart,
      title: "Visual Analytics",
      description: "Beautiful charts showing spending patterns, fuel efficiency, and cost breakdowns."
    },
    {
      icon: Icons.Bell,
      title: "Smart Reminders",
      description: "Never miss oil changes, services, or inspections with intelligent notifications."
    },
    {
      icon: Icons.Receipt,
      title: "Expense Categories",
      description: "Organize all car costs - fuel, maintenance, insurance, parking - in one place."
    },
    {
      icon: Icons.Shield,
      title: "Privacy First",
      description: "Your data stays on your device. No cloud uploads, no tracking, no compromise."
    }
  ]

  const stats = [
    { value: 50, suffix: 'K+', label: 'Active Drivers' },
    { value: 2.5, suffix: 'M', label: 'Receipts Scanned' },
    { value: 98, suffix: '%', label: 'Accuracy Rate' },
  ]

  return (
    <div className="min-h-screen">
      {/* Grain overlay */}
      <div className="grain-overlay" />

      {/* Background */}
      <div className="fixed inset-0 bg-void-950 -z-20" />
      <div className="fixed inset-0 bg-mesh -z-10" />
      <div className="fixed inset-0 bg-grid -z-10" />

      {/* Navigation */}
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50"
        style={{ backgroundColor: navBg }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white">
                <Icons.Car />
              </div>
              <span className="font-display text-xl text-chalk-100">MyCarTally</span>
            </motion.div>

            {/* Desktop nav */}
            <motion.div
              className="hidden md:flex items-center gap-8"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <a href="#features" className="text-chalk-300 hover:text-chalk-100 transition-colors text-sm">Features</a>
              <a href="#about" className="text-chalk-300 hover:text-chalk-100 transition-colors text-sm">How It Works</a>
              <a href="#download" className="text-chalk-300 hover:text-chalk-100 transition-colors text-sm">Download</a>
            </motion.div>

            {/* CTA Button */}
            <motion.div
              className="hidden md:block"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <a href="#download" className="btn-primary text-sm py-2.5 px-5">
                Get Started
              </a>
            </motion.div>

            {/* Mobile menu button */}
            <button
              className="md:hidden text-chalk-300"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <Icons.Close /> : <Icons.Menu />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              className="md:hidden bg-void-900/95 backdrop-blur-xl border-t border-white/5"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
            >
              <div className="px-6 py-6 space-y-4">
                <a href="#features" className="block text-chalk-200 text-lg">Features</a>
                <a href="#about" className="block text-chalk-200 text-lg">How It Works</a>
                <a href="#download" className="block text-chalk-200 text-lg">Download</a>
                <a href="#download" className="btn-primary w-full mt-4">Get Started</a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-24 pb-16 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            {/* Left - Content */}
            <div className="text-center lg:text-left">
              {/* Badges */}
              <motion.div
                className="flex flex-wrap gap-3 justify-center lg:justify-start mb-8"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="badge badge-accent">
                  <Icons.Sparkle />
                  <span>AI-Powered</span>
                </span>
                <span className="badge">
                  <span>Save 30% on Car Costs</span>
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                className="font-display text-5xl md:text-6xl lg:text-7xl leading-[1.05] mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                <span className="text-chalk-100">Track Every</span>
                <br />
                <span className="text-chalk-100">Mile, Every</span>
                <br />
                <span className="gradient-text-static">Expense.</span>
              </motion.h1>

              {/* Subheadline */}
              <motion.p
                className="text-chalk-400 text-lg md:text-xl mb-10 max-w-lg mx-auto lg:mx-0 text-balance"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                Scan receipts, track fuel consumption, and manage maintenance - all in one app. Smart car expense tracking for modern drivers.
              </motion.p>

              {/* CTAs */}
              <motion.div
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <a href="#download" className="btn-primary">
                  <Icons.Apple />
                  <span>Download Free</span>
                </a>
                <a href="#features" className="btn-secondary">
                  <span>See Features</span>
                  <Icons.ArrowRight />
                </a>
              </motion.div>

              {/* Social proof */}
              <motion.div
                className="mt-12 pt-8 border-t border-white/5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
              >
                <div className="flex items-center gap-6 justify-center lg:justify-start">
                  <div className="flex -space-x-2">
                    {[1,2,3,4,5].map((i) => (
                      <div key={i} className="w-8 h-8 rounded-full bg-void-700 border-2 border-void-950 flex items-center justify-center text-xs text-chalk-400">
                        {String.fromCharCode(64 + i)}
                      </div>
                    ))}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-1 text-accent-400">
                      {[1,2,3,4,5].map((i) => (
                        <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                        </svg>
                      ))}
                    </div>
                    <p className="text-chalk-400 text-sm">4.9/5 from 2,000+ reviews</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right - Product Mockup */}
            <div className="flex justify-center lg:justify-end">
              <ProductMockup />
            </div>
          </div>
        </div>
      </section>

      {/* Partner logos */}
      <section className="py-12 px-6 border-y border-white/5">
        <div className="max-w-5xl mx-auto">
          <motion.p
            className="text-center text-chalk-500 text-sm mb-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Trusted by drivers who care about their cars
          </motion.p>
          <motion.div
            className="flex flex-wrap items-center justify-center gap-8 md:gap-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            {['BMW Club', 'Audi Enthusiasts', 'Tesla Owners', 'Mercedes Forum', 'VW Community'].map((name) => (
              <PartnerLogo key={name} name={name} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                className="text-center"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <p className="font-display text-4xl md:text-5xl lg:text-6xl text-chalk-100 mb-2">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-chalk-400 text-sm md:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="badge badge-accent mb-6">
              <Icons.Sparkle />
              <span>Powerful Features</span>
            </span>
            <h2 className="font-display text-4xl md:text-5xl text-chalk-100 mb-4">
              Everything You Need
            </h2>
            <p className="text-chalk-400 text-lg max-w-2xl mx-auto">
              Smart tools designed to save you time and money on car ownership.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <FeatureCard key={feature.title} {...feature} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section id="about" className="py-24 px-6 bg-void-900/30">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl text-chalk-100 mb-4">
              How It Works
            </h2>
            <p className="text-chalk-400 text-lg">
              Start tracking in under 30 seconds
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {[
              { step: '01', title: 'Snap a Receipt', desc: 'Take a photo of any fuel or service receipt with your camera' },
              { step: '02', title: 'Auto-Extract', desc: 'AI reads the receipt and fills in prices, quantities, and dates' },
              { step: '03', title: 'Track & Save', desc: 'View trends, get reminders, and optimize your car spending' },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                className="relative text-center md:text-left"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
              >
                <div className="inline-block font-display text-7xl md:text-8xl text-void-700 mb-4">
                  {item.step}
                </div>
                <h3 className="font-display text-xl md:text-2xl text-chalk-100 mb-3">
                  {item.title}
                </h3>
                <p className="text-chalk-400 leading-relaxed">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Split Layout */}
      <section id="download" className="py-24 px-6 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-accent-500/5 via-transparent to-warm-400/5" />

        <div className="max-w-7xl mx-auto relative">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left - Content */}
            <motion.div
              className="text-center lg:text-left"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="badge badge-accent mb-6">
                <Icons.Sparkle />
                <span>Free Download</span>
              </span>

              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl text-chalk-100 mb-6 leading-tight">
                Start Tracking
                <br />
                <span className="gradient-text-static">Smarter Today</span>
              </h2>

              <p className="text-chalk-400 text-lg md:text-xl mb-8 max-w-lg mx-auto lg:mx-0">
                Join 50,000+ drivers who've taken control of their car expenses. Download free and see results in minutes.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
                <a
                  href="https://apps.apple.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary text-lg px-8 py-4"
                >
                  <Icons.Apple />
                  <span>Download Free</span>
                </a>
              </div>

              {/* Trust indicators */}
              <div className="flex flex-wrap items-center gap-6 justify-center lg:justify-start text-chalk-400 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-accent-400"><Icons.Check /></span>
                  <span>No credit card required</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent-400"><Icons.Check /></span>
                  <span>iOS 16.0+</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-accent-400"><Icons.Check /></span>
                  <span>Privacy focused</span>
                </div>
              </div>
            </motion.div>

            {/* Right - Phone Mockup */}
            <motion.div
              className="flex justify-center lg:justify-end"
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="relative">
                {/* Glow effect */}
                <div className="absolute -inset-12 bg-gradient-to-r from-accent-500/20 via-accent-400/10 to-warm-400/20 blur-3xl opacity-60" />

                {/* iPhone frame - proper 19.5:9 aspect ratio */}
                <div className="relative w-[280px] h-[570px] bg-gradient-to-b from-void-600 to-void-800 rounded-[3rem] p-[3px] shadow-2xl shadow-black/50">
                  {/* Inner bezel */}
                  <div className="w-full h-full bg-void-900 rounded-[2.85rem] p-2">
                    {/* Screen */}
                    <div className="w-full h-full bg-void-950 rounded-[2.5rem] overflow-hidden relative">
                      {/* Dynamic Island */}
                      <div className="absolute top-3 left-1/2 -translate-x-1/2 w-[90px] h-[28px] bg-black rounded-full z-10" />

                      {/* Status bar */}
                      <div className="flex justify-between items-center px-8 pt-4 text-[11px] text-chalk-300">
                        <span className="font-medium">9:41</span>
                        <div className="w-[90px]" /> {/* Space for dynamic island */}
                        <div className="flex items-center gap-1">
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12.33 4.67a.75.75 0 00-1.06 1.06l.72.72H6.5A2.75 2.75 0 003.75 9.2v7.05a2.75 2.75 0 002.75 2.75h11a2.75 2.75 0 002.75-2.75V9.2a2.75 2.75 0 00-2.75-2.75h-5.49l.72-.72a.75.75 0 00-1.06-1.06l-2 2a.75.75 0 000 1.06l2 2a.75.75 0 001.06-1.06l-.72-.72h5.49c.69 0 1.25.56 1.25 1.25v7.05c0 .69-.56 1.25-1.25 1.25h-11c-.69 0-1.25-.56-1.25-1.25V9.2c0-.69.56-1.25 1.25-1.25h5.49l-.72.72a.75.75 0 101.06 1.06l2-2a.75.75 0 000-1.06l-2-2z"/>
                          </svg>
                          <span className="font-medium">100</span>
                        </div>
                      </div>

                      {/* App content */}
                      <div className="px-5 pt-8 pb-6">
                        {/* Header */}
                        <div className="flex items-center justify-between mb-6">
                          <div>
                            <p className="text-chalk-500 text-xs">Total Saved</p>
                            <p className="text-chalk-100 font-display text-3xl">15,420 CZK</p>
                          </div>
                          <div className="w-12 h-12 rounded-2xl bg-accent-500/20 border border-accent-500/30 flex items-center justify-center text-accent-400">
                            <Icons.Chart />
                          </div>
                        </div>

                        {/* Chart card */}
                        <div className="bg-void-800/60 rounded-2xl p-4 mb-4 border border-white/5">
                          <div className="flex items-end justify-between h-24 gap-2 mb-3">
                            {[40, 65, 45, 80, 55, 90, 70].map((h, i) => (
                              <motion.div
                                key={i}
                                className="flex-1 bg-gradient-to-t from-accent-600 to-accent-400 rounded-md"
                                style={{ height: `${h}%` }}
                                initial={{ scaleY: 0 }}
                                whileInView={{ scaleY: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 + i * 0.05, duration: 0.4 }}
                              />
                            ))}
                          </div>
                          <p className="text-chalk-500 text-xs text-center">Monthly Spending Trend</p>
                        </div>

                        {/* Stats grid */}
                        <div className="grid grid-cols-2 gap-3 mb-4">
                          <div className="bg-void-800/60 rounded-xl p-4 text-center border border-white/5">
                            <p className="text-accent-400 font-display text-2xl">-23%</p>
                            <p className="text-chalk-500 text-xs mt-1">vs last month</p>
                          </div>
                          <div className="bg-void-800/60 rounded-xl p-4 text-center border border-white/5">
                            <p className="text-warm-400 font-display text-2xl">127</p>
                            <p className="text-chalk-500 text-xs mt-1">receipts logged</p>
                          </div>
                        </div>

                        {/* Recent entry */}
                        <div className="bg-void-800/60 rounded-xl p-3 border border-white/5">
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-accent-500/20 flex items-center justify-center text-accent-400">
                              <Icons.Fuel />
                            </div>
                            <div className="flex-1">
                              <p className="text-chalk-100 text-sm font-medium">Shell Station</p>
                              <p className="text-chalk-500 text-xs">Today, 2:30 PM</p>
                            </div>
                            <p className="text-chalk-200 font-medium">-850 CZK</p>
                          </div>
                        </div>
                      </div>

                      {/* Home indicator */}
                      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-32 h-1 bg-chalk-300 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-400 to-accent-600 flex items-center justify-center text-white">
                <Icons.Car />
              </div>
              <span className="font-display text-lg text-chalk-100">MyCarTally</span>
            </div>

            <div className="flex items-center gap-8 text-chalk-400 text-sm">
              <a href="#" className="hover:text-chalk-100 transition-colors">Privacy</a>
              <a href="#" className="hover:text-chalk-100 transition-colors">Terms</a>
              <a href="#" className="hover:text-chalk-100 transition-colors">Contact</a>
            </div>

            <p className="text-chalk-500 text-sm">
              2026 MyCarTally. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
