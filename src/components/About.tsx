import { CheckCircle, MapPin } from 'lucide-react'

const highlights = [
  'Owner-operated — Jay handles every job personally',
  '79 Nextdoor Favorites from happy neighbors',
  'Licensed and fully insured for your protection',
  'Honest, upfront pricing with no hidden fees',
  'Clean, respectful work — we treat your home like ours',
  'Serving the entire Minneapolis metro area',
]

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <div className="aspect-[4/3] bg-gradient-to-br from-navy-800 to-navy-950 rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-amber-500 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-navy-950 font-extrabold text-3xl">JH</span>
                  </div>
                  <p className="text-white font-bold text-xl">Jay Holgate</p>
                  <p className="text-slate-400 text-sm">Owner & Lead Craftsman</p>
                  <div className="flex items-center justify-center gap-1 mt-2 text-slate-400 text-sm">
                    <MapPin className="w-4 h-4" />
                    Minneapolis, MN
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div>
            <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-6">
              Your Neighbor,{' '}
              <span className="text-amber-500">Your Handyman</span>
            </h2>
            <p className="text-slate-600 text-lg mb-4 leading-relaxed">
              Holgate Handyman LLC is a locally owned and operated handyman
              service based right here in Minneapolis. Jay Holgate built this
              business on a simple principle: treat every home like your own.
            </p>
            <p className="text-slate-600 mb-8 leading-relaxed">
              With dozens of satisfied customers across the metro and 79
              Nextdoor Favorites, Holgate Handyman has earned a reputation for
              reliable, quality work at fair prices. No corporate overhead,
              no subcontractors — just honest craftsmanship.
            </p>

            <ul className="space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-amber-500 mt-0.5 shrink-0" />
                  <span className="text-slate-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
