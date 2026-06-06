export default function CTASection() {
  return (
    <section id="contact" className="py-32 bg-lake-deep dark:bg-neutral-950 text-white transition-colors duration-300">
      <div className="mx-auto max-w-4xl px-6 text-center space-y-12">
        <div className="space-y-4">
          <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase grayscale hover:grayscale-0 transition-all duration-700">
            Start Your <span className="text-lake-medium">Journey</span>
          </h2>
          <p className="mx-auto max-w-md text-lg text-white/70 font-medium leading-relaxed">
            Ready to experience Bovilla? Reach out to us for bookings, group rates, or custom adventures.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 pt-8">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 text-left space-y-6 backdrop-blur-sm">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-lake-light">Contact Info</h3>
            <div className="space-y-4">
              <p className="flex items-center gap-4 text-lg">
                <span className="text-lake-medium">📱</span> +355 69 000 0000
              </p>
              <p className="flex items-center gap-4 text-lg">
                <span className="text-lake-medium">✉️</span> hello@bovillakayaks.al
              </p>
              <p className="flex items-center gap-4 text-lg">
                <span className="text-lake-medium">📍</span> Bovilla Lake, Shkallë
              </p>
            </div>
          </div>

          <div className="p-8 rounded-3xl bg-white dark:bg-neutral-800 text-lake-deep dark:text-white text-left space-y-6 shadow-2xl transition-colors duration-300">
            <h3 className="text-xs font-black uppercase tracking-[0.3em] text-lake-deep/50 dark:text-white/30">Quick Booking</h3>
            <form className="space-y-4">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border-none text-sm font-bold placeholder-neutral-400 dark:placeholder-neutral-500 focus:ring-2 focus:ring-lake-medium"
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full px-4 py-3 rounded-xl bg-neutral-100 dark:bg-neutral-900 border-none text-sm font-bold placeholder-neutral-400 dark:placeholder-neutral-500 focus:ring-2 focus:ring-lake-medium"
              />
              <button className="w-full py-4 rounded-xl bg-[var(--accent-color)] text-white text-xs font-black uppercase tracking-widest shadow-xl shadow-black/10 hover:opacity-90 transition-all">
                Send Request
              </button>

            </form>
          </div>
        </div>
      </div>
    </section>
  )
}



