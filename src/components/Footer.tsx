import { Wrench } from 'lucide-react'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-950 border-t border-navy-800 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
              <Wrench className="w-4 h-4 text-navy-950" />
            </div>
            <span className="text-white font-bold">Holgate Handyman LLC</span>
          </div>

          <p className="text-slate-500 text-sm text-center">
            &copy; {year} Holgate Handyman LLC. All rights reserved. Minneapolis, MN.
          </p>

          <div className="flex gap-6">
            <a href="#services" className="text-slate-400 hover:text-amber-400 text-sm transition-colors">
              Services
            </a>
            <a href="#about" className="text-slate-400 hover:text-amber-400 text-sm transition-colors">
              About
            </a>
            <a href="#contact" className="text-slate-400 hover:text-amber-400 text-sm transition-colors">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
