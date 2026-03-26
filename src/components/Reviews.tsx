import { Star, Quote } from 'lucide-react'

const reviews = [
  {
    name: 'Sarah M.',
    location: 'Uptown, Minneapolis',
    rating: 5,
    text: 'Jay was incredibly professional and did an amazing job on our bathroom tile work. He showed up on time, kept the workspace clean, and the finished product looks fantastic. Highly recommend!',
  },
  {
    name: 'Mike T.',
    location: 'Northeast Minneapolis',
    rating: 5,
    text: 'Called Jay for a leaky faucet and some drywall repair. He fit me in the next day and knocked both jobs out in a few hours. Fair pricing and great work. Will definitely call again.',
  },
  {
    name: 'Jennifer L.',
    location: 'Linden Hills',
    rating: 5,
    text: 'We have used Jay for multiple projects around our home and he never disappoints. From painting to installing shelves to fixing our deck — he does it all. Best handyman in Minneapolis!',
  },
  {
    name: 'David K.',
    location: 'St. Louis Park',
    rating: 5,
    text: 'After trying several handymen who never showed up, Jay was a breath of fresh air. On time, honest pricing, and quality work. He replaced all our interior doors and they look great.',
  },
]

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
      ))}
    </div>
  )
}

export default function Reviews() {
  return (
    <section id="reviews" className="py-20 sm:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-amber-600 font-semibold text-sm uppercase tracking-wider">
            Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-2 mb-4">
            What Our Customers Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-2">
            <Stars count={5} />
            <span className="text-slate-600 font-medium">5.0 Average Rating</span>
          </div>
          <p className="text-slate-500">
            79 Nextdoor Favorites and counting
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-amber-100" />
              <Stars count={review.rating} />
              <p className="text-slate-600 mt-4 mb-6 leading-relaxed relative">
                {review.text}
              </p>
              <div>
                <p className="font-bold text-slate-900">{review.name}</p>
                <p className="text-slate-400 text-sm">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
