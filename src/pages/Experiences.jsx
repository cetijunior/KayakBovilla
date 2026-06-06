import { tours } from '../data/tours.js'
import TourCard from '../components/TourCard.jsx'

export default function Experiences() {
  return (
    <main className="bg-linear-to-b from-neutral-sand via-nature-light/5 to-neutral-sand pt-24 pb-16 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-125 h-125 bg-nature-light/10 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3" />
      <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-lake-sky/5 rounded-full blur-3xl" />
      <section className="mx-auto max-w-6xl px-6 md:px-12 lg:px-24 relative z-10">
        <header className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-widest text-nature-light mb-2">
            Experiences
          </p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-neutral-slate leading-tight mb-3">
            Kayak adventures on Bovilla Reservoir.
          </h1>
          <p className="text-base font-medium text-neutral-slate leading-relaxed max-w-2xl">
            All experiences include premium kayaks, lightweight paddles, safe life jackets, and a local guide. No previous kayaking experience required—just comfort in the water and a big smile!
          </p>
        </header>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {tours.map((tour) => (
            <TourCard key={tour.id} tour={tour} />
          ))}
        </div>
      </section>
    </main>
  )
}

