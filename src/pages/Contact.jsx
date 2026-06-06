export default function Contact() {
  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-6 md:px-12 lg:px-24 grid gap-12 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] relative z-10 py-16"
    >
        <div className="space-y-6">
          <header>
            <p className="text-sm font-bold uppercase tracking-widest text-nature-light mb-2">
              Contact Us
            </p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-neutral-slate leading-tight mb-3">
              Reach out before you paddle!
            </h1>
            <p className="text-base font-medium text-neutral-slate max-w-md leading-relaxed">
              Send us a quick message about your dates, group size, and any questions. We usually reply within a few hours.
            </p>
          </header>

          <dl className="grid gap-5 text-base text-neutral-slate">
            <div className="flex gap-3 items-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-lake-sky to-lake-medium shadow-md text-white font-bold">
                +
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-neutral-slate/70 mb-1">
                  Phone
                </dt>
                <dd className="font-medium text-neutral-slate">+355 XX XXX XXXX</dd>
              </div>
            </div>
            
            <div className="flex gap-3 items-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-accent-warm to-accent-coral shadow-md text-white font-bold">
                @
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-neutral-slate/70 mb-1">
                  Email
                </dt>
                <dd className="font-medium text-neutral-slate">hello@bovillakayak.com</dd>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-nature-light to-nature-green shadow-md text-white font-bold">
                R
              </div>
              <div>
                <dt className="text-xs font-bold uppercase tracking-widest text-neutral-slate/70 mb-1">
                  Location
                </dt>
                <dd className="font-medium text-neutral-slate max-w-xs">
                  Bovilla Reservoir, Albania — exact meeting point sent after booking.
                </dd>
              </div>
            </div>
          </dl>
        </div>

        <form className="space-y-4 rounded-2xl bg-white/40 backdrop-blur-md p-6 shadow-lg border border-white/60 text-neutral-slate">
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wide text-neutral-slate">
              Name
            </label>
            <input
              type="text"
              placeholder="Jane Doe"
              className="w-full rounded-lg border border-white/40 bg-white/30 backdrop-blur-sm px-3 py-2.5 text-sm font-medium text-neutral-slate placeholder-neutral-600 focus:border-lake-medium focus:ring-2 focus:ring-lake-medium/40 focus:outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wide text-neutral-slate">
              Email
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className="w-full rounded-lg border border-white/40 bg-white/30 backdrop-blur-sm px-3 py-2.5 text-sm font-medium text-neutral-slate placeholder-neutral-600 focus:border-lake-medium focus:ring-2 focus:ring-lake-medium/40 focus:outline-none transition-all"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-xs font-bold uppercase tracking-wide text-neutral-slate">
              Message
            </label>
            <textarea
              rows="4"
              placeholder="Tell us when you'd like to visit and how many people will join!"
              className="w-full rounded-lg border border-white/40 bg-white/30 backdrop-blur-sm px-3 py-2.5 text-sm font-medium text-neutral-slate placeholder-neutral-600 focus:border-lake-medium focus:ring-2 focus:ring-lake-medium/40 focus:outline-none transition-all resize-none"
            />
          </div>
          <button
            type="button"
            className="mt-3 inline-flex w-full items-center justify-center rounded-lg bg-linear-to-r from-lake-deep to-lake-medium px-6 py-3 text-sm font-extrabold uppercase tracking-widest text-white shadow-lg shadow-lake-deep/40 hover:from-lake-medium hover:to-lake-sky hover:-translate-y-0.5 hover:shadow-lg transition-all duration-300"
          >
            Send message!
          </button>
        </form>
    </section>
  )
}

