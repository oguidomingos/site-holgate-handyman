import { Phone, Star, Shield, Clock } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center bg-navy-950 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(251,191,36,0.08)_0%,_transparent_60%)]" />
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-50 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 sm:py-40">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 mb-6">
            <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="text-amber-400 text-sm font-medium">79 Nextdoor Favorites</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
            Minneapolis&apos; Most{' '}
            <span className="text-amber-400">Trusted</span>{' '}
            Handyman
          </h1>

          <p className="text-lg sm:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
            From small repairs to full home improvements — Jay Holgate delivers
            quality craftsmanship you can count on. Serving the Minneapolis
            metro with pride.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-12">
            <a
              href="tel:+16124188162"
              className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-600 text-navy-950 font-bold px-8 py-4 rounded-xl transition-colors text-lg shadow-lg shadow-amber-500/20"
            >
              <Phone className="w-5 h-5" />
              Call Now — Free Estimate
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-slate-600 hover:border-amber-400 text-white hover:text-amber-400 font-semibold px-8 py-4 rounded-xl transition-colors text-lg"
            >
              View Services
            </a>
          </div>

          <div className="flex flex-wrap gap-6 sm:gap-10">
            <div className="flex items-center gap-2 text-slate-400">
              <Shield className="w-5 h-5 text-amber-400" />
              <span className="text-sm">Licensed &amp; Insured</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Clock className="w-5 h-5 text-amber-400" />
              <span className="text-sm">Same-Day Availability</span>
            </div>
            <div className="flex items-center gap-2 text-slate-400">
              <Star className="w-5 h-5 text-amber-400" />
              <span className="text-sm">Top-Rated Professional</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
