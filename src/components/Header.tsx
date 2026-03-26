import { useState } from 'react'
import { Menu, X, Phone, Wrench } from 'lucide-react'

const navLinks = [
  { href: '#services', label: 'Services' },
  { href: '#about', label: 'About' },
  { href: '#reviews', label: 'Reviews' },
  { href: '#contact', label: 'Contact' },
]

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-navy-950/95 backdrop-blur-sm border-b border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-amber-500 rounded-lg flex items-center justify-center">
              <Wrench className="w-5 h-5 text-navy-950" />
            </div>
            <div className="text-white">
              <span className="font-bold text-lg leading-tight block">Holgate</span>
              <span className="text-amber-400 text-xs tracking-wider uppercase">Handyman</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-amber-400 transition-colors text-sm font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+16124188162"
              className="inline-flex items-center gap-2 bg-amber-500 hover:bg-amber-600 text-navy-950 font-semibold px-5 py-2.5 rounded-lg transition-colors text-sm"
            >
              <Phone className="w-4 h-4" />
              (612) 418-8162
            </a>
          </nav>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white p-2"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-navy-900 border-t border-navy-800">
          <nav className="px-4 py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-slate-300 hover:text-amber-400 transition-colors py-2 text-base"
              >
                {link.label}
              </a>
            ))}
            <a
              href="tel:+16124188162"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-navy-950 font-semibold px-5 py-3 rounded-lg transition-colors mt-2"
            >
              <Phone className="w-4 h-4" />
              (612) 418-8162
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
