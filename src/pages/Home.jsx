import Hero from '../components/Hero.jsx'
import GalleryGrid from '../components/GalleryGrid.jsx'
import CTASection from '../components/CTASection.jsx'
import { tours } from '../data/tours.js'
import TourCard from '../components/TourCard.jsx'

export default function Home() {
  return (
    <main className="transition-colors duration-300">
      <Hero />

      {/* Simplified Highlights */}
      <section className="py-24 bg-[var(--bg-highlights)] transition-colors duration-300">
        <div className="mx-auto max-w-5xl px-6 md:px-12">
          <div className="grid gap-12 md:grid-cols-3">
            {[
              {
                title: 'Emerald Waters',
                body: 'Bovilla Lake is famous for its stunning green hue, surrounded by dramatic limestone cliffs.',
              },
              {
                title: 'Expert Guides',
                body: 'Small groups led by locals who know every hidden cove and the best mountain views.',
              },
              {
                title: 'Pure Serenity',
                body: 'Just 45 minutes from Tirana, but worlds away from the city noise and bustle.',
              },
            ].map((item) => (
              <div key={item.title} className="space-y-4">
                <div className="h-0.5 w-12 bg-lake-medium" />
                <h3 className="text-xl font-black uppercase tracking-tighter text-[var(--accent-color)] transition-colors duration-300">
                  {item.title}
                </h3>
                <p className="text-base text-[var(--text-muted)] font-medium leading-relaxed transition-colors duration-300">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tours / Experiences */}
      <section id="experiences" className="py-32 bg-[var(--bg-tours)] transition-colors duration-300">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="mb-20 text-center space-y-4">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter text-[var(--accent-color)] uppercase leading-none transition-colors duration-300">
              Mountain <span className="text-lake-medium">Adventures</span>
            </h2>
            <p className="mx-auto max-w-xl text-lg text-[var(--text-muted)] font-medium transition-colors duration-300">
              Choose your pace. Whether you want a quiet sunrise paddle or a full day of exploration.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {tours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        </div>
      </section>

      <GalleryGrid />
      <CTASection />
    </main>
  )
}



