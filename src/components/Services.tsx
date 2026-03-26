import {
  Paintbrush,
  Hammer,
  Droplets,
  DoorOpen,
  Lightbulb,
  Fence,
  Wrench,
  Home,
} from 'lucide-react'

const services = [
  {
    icon: Hammer,
    title: 'General Repairs',
    description:
      'Drywall patching, trim work, shelving installation, and all-around fixes for your home.',
  },
  {
    icon: Paintbrush,
    title: 'Painting & Staining',
    description:
      'Interior and exterior painting, deck staining, and cabinet refinishing with clean, lasting results.',
  },
  {
    icon: Droplets,
    title: 'Plumbing Fixes',
    description:
      'Faucet repairs, toilet fixes, garbage disposal installs, and minor plumbing solutions.',
  },
  {
    icon: Lightbulb,
    title: 'Electrical',
    description:
      'Light fixture installs, ceiling fan mounting, outlet and switch replacements.',
  },
  {
    icon: DoorOpen,
    title: 'Doors & Windows',
    description:
      'Door hanging, lock installs, weatherstripping, and window screen repair or replacement.',
  },
  {
    icon: Fence,
    title: 'Outdoor & Decks',
    description:
      'Fence repair, deck maintenance, power washing, and seasonal outdoor projects.',
  },
  {
    icon: Home,
    title: 'Remodeling',
    description:
      'Bathroom updates, kitchen backsplash, tile work, and small-scale renovation projects.',
  },
  {
    icon: Wrench,
    title: 'Maintenance',
    description:
      'Gutter cleaning, caulking, weather-proofing, and preventative home maintenance.',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
            What We Do
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-4">
            Handyman Services You Can Trust
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto text-lg">
            No job is too small. From quick fixes to bigger projects, we handle
            it all with care and craftsmanship.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <div
              key={service.title}
              className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow border border-slate-100 group"
            >
              <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-4 group-hover:bg-amber-100 transition-colors">
                <service.icon className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">
                {service.title}
              </h3>
              <p className="text-slate-500 text-sm leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
