export default function About() {
  return (
    <section
      id="about"
      className="mx-auto max-w-6xl px-6 md:px-12 lg:px-24 space-y-12 relative z-10 py-16"
    >
        <header className="max-w-3xl space-y-3">
          <p className="text-sm font-bold uppercase tracking-widest text-nature-light mb-2">
            About Bovilla
          </p>
          <h1 className="text-3xl md:text-5xl font-extrabold text-neutral-slate leading-tight">
            Albania&apos;s quiet mountain reservoir.
          </h1>
          <p className="text-base font-medium text-neutral-slate leading-relaxed max-w-2xl">
            Bovilla Reservoir sits in the hills above Tirana, surrounded by steep cliffs, pine forests, and clear emerald water. It&apos;s close enough for a half-day escape, but far enough to feel like you&apos;ve left the city entirely behind.
          </p>
        </header>

        <div className="grid gap-8 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-start">
          <div className="space-y-4 text-base font-medium text-neutral-slate leading-relaxed">
            <p>
              The reservoir supplies drinking water to Tirana, which helps keep the surrounding nature protected and quiet. No noisy motorboats, no big crowds—just the sound of paddles splashing and birds singing.
            </p>
            <p>
              From your kayak, you&apos;ll see steep rocky walls dropping into emerald water, narrow inlets hidden between cliffs, and breathtaking views back towards the wild mountains of central Albania.
            </p>
            <p>
              We started Bovilla Kayak to share this place in a simple, low impact way: small groups, slow pace, and deep respect for the environment. Let&apos;s paddle together!
            </p>
          </div>

          <aside className="space-y-4 rounded-2xl bg-white p-6 shadow-lg border border-white/80">
            <h2 className="text-lg font-extrabold text-neutral-slate">
              Only 30 minutes from Tirana
            </h2>
            <ul className="space-y-3 text-sm font-medium text-neutral-slate">
              <li className="flex items-start gap-3">
                <span className="text-lake-medium text-lg font-bold">✓</span> Drive north from Tirana towards Bovilla Reservoir.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lake-medium text-lg font-bold">✓</span> Simple meeting point with clear GPS pin.
              </li>
              <li className="flex items-start gap-3">
                <span className="text-lake-medium text-lg font-bold">✓</span> Parking available perfectly near the water.
              </li>
            </ul>
            <div className="mt-6 rounded-lg bg-lake-light/5 p-4 text-sm text-neutral-slate border border-lake-light/20">
              <p className="font-extrabold text-neutral-slate mb-1">
                Map & directions
              </p>
              <p className="font-medium text-neutral-slate">
                We&apos;ll send you a Google Maps link and step-by-step directions after you book, including the exact meeting point at the beautiful lakeshore.
              </p>
            </div>
          </aside>
        </div>

        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl bg-white p-8 shadow-lg border border-white/80">
            <h2 className="text-lg font-extrabold text-neutral-slate">
              Who runs the tours
            </h2>
            <p className="mt-3 text-base font-medium text-neutral-slate leading-relaxed">
              Bovilla Kayak is run by local outdoor enthusiasts who have been exploring the reservoir and its wild surroundings for years. We speak English and Albanian, and we keep group sizes intentionally small so we can adapt the experience to you.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-8 shadow-lg border border-white/80">
            <h2 className="text-lg font-extrabold text-neutral-slate">
              Our approach
            </h2>
            <p className="mt-3 text-base font-medium text-neutral-slate leading-relaxed">
              We focus on calm, safe experiences with plenty of time to stop for amazing photos, refreshing swimming, and quiet moments. The goal is not speed—it&apos;s a deep, meaningful connection with the spectacular place.
            </p>
          </div>
        </section>
    </section>
  )
}

